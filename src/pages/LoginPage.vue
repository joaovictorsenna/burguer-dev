<template>
  <q-page class="login-page">
    <div class="row full-height no-wrap">
      <!-- Left Side - Logo -->
      <div class="col-md-6 col-12 left-side flex flex-center">
        <div class="logo-container text-center">
          <div class="logo-wrapper">
            <img src="../assets/Logo 1(1).svg" alt="Dev Burguer" class="logo-image" />

          </div>
        </div>
      </div>

      <!-- Right Side - Login Form -->
      <div class="col-md-6 col-12 right-side flex flex-center" :style="{ width: '55vw' }">
        <div class="form-container">
          <div class="welcome-text">
            <h2>Olá, seja bem vindo ao <span class="highlight">Dev Burguer!</span></h2>
            <p>Acesse com seu <span class="highlight">Login e senha.</span></p>
          </div>

          <q-form @submit="onSubmit" class="login-form">
            <div class="form-group">
              <label class="form-label">Email</label>
              <q-input
                v-model="email"
                filled
                type="email"
                class="custom-input"
                :rules="[val => !!val || 'Email é obrigatório']"
              />
            </div>

            <div class="form-group">
              <label class="form-label">Senha</label>
              <q-input
                v-model="password"
                filled
                type="password"
                class="custom-input"
                :rules="[val => !!val || 'Senha é obrigatória']"
              />
            </div>

            <q-btn
            to="/home"
              type="submit"
              class="login-btn full-width"
              label="ENTRAR"
              no-caps
              :loading="loading"
            />
          </q-form>

          <div class="forgot-password">
            <router-link to="/register" class="forgot-link">
              Não possui uma conta? Cadastre-se
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: '',
      loading: false
    }
  },
  methods: {
    async onSubmit() {
      this.loading = true
      try {
        // Aqui você implementará a lógica de login
        console.log('Login attempt:', { email: this.email, password: this.password })
        // Simular delay de API
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Redirecionar após login bem-sucedido
        this.$router.push('/dashboard')
      } catch (error) {
        console.error('Login error:', error)
        this.$q.notify({
          type: 'negative',
          message: 'Erro ao fazer login'
        })
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  overflow: hidden;
}

.left-side {
  background: linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6)),
              url('../assets/bg\ 1\(1\).svg');
  background-size: cover;
  background-position: center;
  position: relative;
  height: auto;
  width: 67%;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('../assets/bg\ 1\(1\).svg') repeat;
    opacity: 0.3;
    z-index: 1;
  }

  .logo-container {
    position: relative;
    z-index: 2;
  }

  .logo-wrapper {
    background: rgba(138, 79, 158, 0.9);
    padding: 40px;
    border-radius: 20px;
    transform: rotate(-5deg);
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    width: 222px;
    height: 204px;
    transform: scale(1.9);


    .logo-image {
      display: block;
      margin: 0 auto;
      transform: scale(1.3);
      transform-origin: center;
      height: 135px;
    }

    .logo-text {
      margin: 0;

      .dev-text {
        color: white;
        font-size: 2.5rem;
        font-weight: 300;
        font-style: italic;
        display: block;
        margin-bottom: -10px;
      }

      .burguer-text {
        color: white;
        font-size: 2.8rem;
        font-weight: bold;
        font-family: cursive;
        display: block;
      }
    }
  }
}

.right-side {
  background: linear-gradient(135deg, rgba(0,0,0,0.9), rgba(0,0,0,0.7)),
              url('../assets/Padrão\ 1.png');
  background-size: cover;
  background-position: center;
  color: white;
  padding: 40px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('../assets/Padrão\ 1.png') repeat;
    opacity: 0.1;
  }
}

.form-container {
  width: 100%;
  max-width: 400px;
  position: relative;
  z-index: 2;
}

.welcome-text {
  margin-bottom: 15px;
  text-align: left;


  h2 {
    font-size: 25px;
    margin-bottom: 10px;
    font-weight: 300;
    line-height: 1.3;
    font-family: 'Road Rage', Regular;
    text-align: center;

  }

  p {
    font-size: 25px;
    margin: 0;
    opacity: 0.9;
    text-align: center;
    font-family: 'Road Rage', Regular;
  }

  .highlight {
    color: #8a4f9e;
    font-weight: bold;
  }
}

.login-form {
  .form-group {
    margin-bottom: 15px;

    .form-label {
      display: block;
      margin-bottom: 8px;
      color: white;
      font-size: 1rem;
      font-weight: 500;
    }
  }
}

:deep(.custom-input) {
  .q-field__control {
    background: white;
    border-radius: 8px;
    min-height: 50px;

    .q-field__native {
      color: #333;
      font-size: 1rem;
    }
  }

  .q-field__bottom {
    display: none;
  }
}

.login-btn {
  background: linear-gradient(135deg, #8a4f9e, #a855c2);
  color: white;
  border-radius: 8px;
  height: 50px;
  font-size: 25px;
  font-weight: bold;
  letter-spacing: 1px;
  margin-top: 20px;
  box-shadow: 0 4px 15px rgba(138, 79, 158, 0.3);
  transition: all 0.3s ease;
  font-family: 'Road Rage', Regular;

  &:hover {
    box-shadow: 0 6px 20px rgba(138, 79, 158, 0.4);
    transform: translateY(-1px);
  }
}

.forgot-password {
  text-align: center;
  margin-top: 30px;

  .forgot-link {
    color: white;
    text-decoration: underline;
    font-size: 0.95rem;
    opacity: 0.8;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 1;
      color: #8a4f9e;
    }
  }
}

// Responsividade
@media (max-width: 768px) {
  .login-page {
    .row {
      flex-direction: column;
    }

    .left-side {
      min-height: 40vh;


      .logo-wrapper {
        padding: 20px;
        transform: none;

        .logo-image {
          width: 80px;
          height: 80px;
        }

        .dev-text {
          font-size: 1.8rem;
        }

        .burguer-text {
          font-size: 2rem;
        }
      }
    }

    .right-side {
      min-height: 60vh;
      padding: 20px;
    }

    .welcome-text h2 {
      font-size: 1.4rem;
    }

    .form-container {
      max-width: 100%;
    }
  }
}
</style>
