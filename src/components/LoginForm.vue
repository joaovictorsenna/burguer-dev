<template>
  <div class="login-form-component">
    <div class="welcome-section fade-in">
      <h2 class="welcome-title">
        Olá, seja bem vindo ao <span class="brand-highlight">Dev Burguer!</span>
      </h2>
      <p class="welcome-subtitle">
        Acesse com seu <span class="brand-highlight">Login e senha.</span>
      </p>
    </div>

    <q-form @submit="handleSubmit" class="auth-form slide-in-right">
      <div class="input-group">
        <label class="input-label">Email</label>
        <q-input
          v-model="formData.email"
          filled
          type="email"
          class="custom-field"
          placeholder="Digite seu email"
          :rules="emailRules"
          lazy-rules
          hide-bottom-space
        >
          <template v-slot:prepend>
            <q-icon name="mail" class="input-icon" />
          </template>
        </q-input>
      </div>

      <div class="input-group">
        <label class="input-label">Senha</label>
        <q-input
          v-model="formData.password"
          filled
          :type="showPassword ? 'text' : 'password'"
          class="custom-field"
          placeholder="Digite sua senha"
          :rules="passwordRules"
          lazy-rules
          hide-bottom-space
        >
          <template v-slot:prepend>
            <q-icon name="lock" class="input-icon" />
          </template>
          <template v-slot:append>
            <q-icon
              :name="showPassword ? 'visibility' : 'visibility_off'"
              class="cursor-pointer input-icon"
              @click="showPassword = !showPassword"
            />
          </template>
        </q-input>
      </div>

      <q-btn
        type="submit"
        class="submit-btn full-width"
        :loading="loading"
        :disable="!isFormValid"
      >
        <template v-slot:loading>
          <q-spinner-hourglass class="on-left" />
          Entrando...
        </template>
        ENTRAR
      </q-btn>
    </q-form>

    <div class="form-footer slide-in-right">
      <q-btn
        flat
        no-caps
        class="forgot-btn"
        @click="$emit('forgot-password')"
      >
        Não possui conta? Clique aqui.
      </q-btn>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  emits: ['submit', 'forgot-password'],
  props: {
    loading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      formData: {
        email: '',
        password: ''
      },
      showPassword: false,
      emailRules: [
        val => !!val || 'Email é obrigatório',
        val => /.+@.+\..+/.test(val) || 'Email deve ser válido'
      ],
      passwordRules: [
        val => !!val || 'Senha é obrigatória',
        val => val.length >= 6 || 'Senha deve ter pelo menos 6 caracteres'
      ]
    }
  },
  computed: {
    isFormValid() {
      return this.formData.email &&
             this.formData.password &&
             /.+@.+\..+/.test(this.formData.email) &&
             this.formData.password.length >= 6
    }
  },
  methods: {
    handleSubmit() {
      this.$emit('submit', { ...this.formData })
    },
    clearForm() {
      this.formData.email = ''
      this.formData.password = ''
      this.showPassword = false
    }
  }
}
</script>

<style lang="scss" scoped>
.login-form-component {
  width: 100%;
  max-width: 420px;
}

.welcome-section {
  margin-bottom: 40px;
  text-align: left;

  .welcome-title {
    font-size: 1.8rem;
    margin-bottom: 12px;
    font-weight: 300;
    line-height: 1.4;
    color: white;
  }

  .welcome-subtitle {
    font-size: 1.1rem;
    margin: 0;
    opacity: 0.9;
    color: white;
  }

  .brand-highlight {
    color: var(--primary-color, #8a4f9e);
    font-weight: 600;
  }
}

.auth-form {
  .input-group {
    margin-bottom: 28px;

    .input-label {
      display: block;
      margin-bottom: 10px;
      color: white;
      font-size: 1rem;
      font-weight: 500;
      letter-spacing: 0.5px;
    }
  }
}

:deep(.custom-field) {
  .q-field__control {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 12px;
    min-height: 52px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .q-field__native {
      color: #333;
      font-size: 1rem;
      padding-left: 8px;
    }

    .input-icon {
      color: var(--primary-color, #8a4f9e);
      opacity: 0.7;
    }
  }

  &.q-field--focused .q-field__control {
    box-shadow: 0 0 0 2px rgba(138, 79, 158, 0.3);
  }

  .q-field__bottom {
    display: none;
  }
}

.submit-btn {
  background: linear-gradient(135deg, var(--primary-color, #8a4f9e), var(--primary-light, #a855c2));
  color: white;
  border-radius: 12px;
  height: 52px;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1.2px;
  margin-top: 24px;
  box-shadow: 0 6px 20px rgba(138, 79, 158, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover:not(:disabled) {
    box-shadow: 0 8px 25px rgba(138, 79, 158, 0.4);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.form-footer {
  text-align: center;
  margin-top: 32px;

  .forgot-btn {
    color: white;
    font-size: 0.95rem;
    opacity: 0.8;
    padding: 8px 16px;
    border-radius: 8px;
    transition: all 0.3s ease;
    text-decoration: underline;
    text-underline-offset: 4px;

    &:hover {
      opacity: 1;
      color: var(--primary-color, #8a4f9e);
      background: rgba(255, 255, 255, 0.1);
      text-decoration: none;
    }
  }
}

// Animações
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.fade-in {
  animation: fadeIn 0.6s ease-out;
}

.slide-in-right {
  animation: slideInRight 0.6s ease-out 0.2s both;
}

// Responsividade
@media (max-width: 768px) {
  .login-form-component {
    max-width: 100%;
  }

  .welcome-section {
    margin-bottom: 32px;

    .welcome-title {
      font-size: 1.5rem;
    }

    .welcome-subtitle {
      font-size: 1rem;
    }
  }

  .auth-form .input-group {
    margin-bottom: 24px;
  }

  .submit-btn {
    height: 48px;
    font-size: 1rem;
  }
}
</style>
