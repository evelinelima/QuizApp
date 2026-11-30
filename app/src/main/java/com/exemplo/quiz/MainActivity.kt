package com.exemplo.quiz

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.addCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import org.json.JSONObject

/**
 * O app Android é só uma "moldura": uma WebView em tela cheia que abre o quiz
 * da pasta web/ (copiada para os assets na hora de gerar o APK).
 * Assim celular, painel interativo, Android TV, Windows e navegador usam o mesmo código.
 */
class MainActivity : ComponentActivity() {

    private lateinit var web: WebView

    // Exportar: o JavaScript entrega o conteúdo e o Android pergunta onde salvar.
    private var conteudoParaSalvar: String? = null
    private val criarArquivo =
        registerForActivityResult(ActivityResultContracts.CreateDocument("application/json")) { uri ->
            val conteudo = conteudoParaSalvar
            conteudoParaSalvar = null
            if (uri == null || conteudo == null) return@registerForActivityResult
            val ok = runCatching {
                contentResolver.openOutputStream(uri)?.use { it.write(conteudo.toByteArray()) } != null
            }.getOrDefault(false)
            avisar(if (ok) "Arquivo salvo" else "Não foi possível salvar o arquivo")
        }

    // Importar: o <input type="file"> da página abre o seletor de arquivos do Android.
    private var callbackArquivo: ValueCallback<Array<Uri>>? = null
    private val abrirArquivo =
        registerForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
            callbackArquivo?.onReceiveValue(if (uri != null) arrayOf(uri) else null)
            callbackArquivo = null
        }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, false)

        web = WebView(this).apply {
            setBackgroundColor(Color.TRANSPARENT)
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true            // localStorage: guarda as perguntas
            settings.mediaPlaybackRequiresUserGesture = false
            isFocusable = true
            isFocusableInTouchMode = true
            addJavascriptInterface(PonteJs(), "AndroidQuiz")
            webViewClient = object : WebViewClient() {
                // Só o quiz abre aqui dentro; qualquer outro link vai para o navegador.
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    val url = request.url
                    if (url.scheme == "file" && url.path.orEmpty().startsWith("/android_asset/")) return false
                    runCatching { startActivity(Intent(Intent.ACTION_VIEW, url)) }
                    return true
                }
            }
            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(
                    view: WebView,
                    callback: ValueCallback<Array<Uri>>,
                    params: FileChooserParams,
                ): Boolean {
                    callbackArquivo?.onReceiveValue(null)
                    callbackArquivo = callback
                    return try {
                        abrirArquivo.launch(arrayOf("application/json", "text/plain", "application/octet-stream"))
                        true
                    } catch (e: ActivityNotFoundException) {
                        callbackArquivo = null
                        avisar("Este aparelho não tem um seletor de arquivos")
                        false
                    }
                }
            }
        }

        // A WebView fica dentro de uma moldura que desvia de câmera/entalhe e barras do sistema.
        val moldura = FrameLayout(this).apply { addView(web) }
        setContentView(moldura)
        ViewCompat.setOnApplyWindowInsetsListener(moldura) { v, insets ->
            val margens = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            v.setPadding(margens.left, margens.top, margens.right, margens.bottom)
            WindowInsetsCompat.CONSUMED
        }

        // Tela cheia de verdade (bom para TV e painel); arrastar da borda mostra as barras.
        WindowInsetsControllerCompat(window, moldura).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }

        // Botão "voltar" (celular ou controle da TV): o quiz volta uma tela; no início, fecha o app.
        onBackPressedDispatcher.addCallback(this) {
            web.evaluateJavascript("window.quizVoltar ? quizVoltar() : false") { resultado ->
                if (resultado != "true") finish()
            }
        }

        web.loadUrl("file:///android_asset/index.html")
        web.requestFocus()
    }

    private fun avisar(texto: String) {
        web.evaluateJavascript("window.quizAviso && quizAviso(${JSONObject.quote(texto)})", null)
    }

    /** Funções que o JavaScript do quiz pode chamar (window.AndroidQuiz). */
    inner class PonteJs {
        @JavascriptInterface
        fun salvarArquivo(nome: String, conteudo: String) {
            runOnUiThread {
                conteudoParaSalvar = conteudo
                try {
                    criarArquivo.launch(nome)
                } catch (e: ActivityNotFoundException) {
                    conteudoParaSalvar = null
                    avisar("Este aparelho não permite salvar arquivos")
                }
            }
        }
    }
}
