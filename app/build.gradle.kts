plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.exemplo.quiz"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.exemplo.quiz"
        minSdk = 24
        targetSdk = 35
        versionCode = 9
        versionName = "4.4.1"
    }

    // Assinatura fixa: todo APK (gerado aqui, no GitHub ou em outro computador) sai com a
    // mesma chave. Assim uma versão nova instala por cima da antiga sem apagar as perguntas.
    // É uma chave de teste (senha padrão "android"), própria para instalar à mão, não para a Play Store.
    signingConfigs {
        getByName("debug") {
            storeFile = file("chave-assinatura.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    // O quiz em si mora na pasta web/ (a mesma usada no Windows e no navegador).
    sourceSets {
        getByName("main") {
            assets.srcDir("../web")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
}
