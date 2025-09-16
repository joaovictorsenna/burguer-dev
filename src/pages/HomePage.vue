<template>
  <q-header elevated class="custom-header">
    <q-toolbar>

      <!-- Logo -->
      <div class="row items-center">
        <img src="../assets/Logo 2.png" alt="Logo" style="height:40px;" />

        <!-- Menu ao lado da logo -->
        <div class="row items-center q-ml-md q-gutter-md">
          <q-btn flat label="Home" class="text-white" />
          <q-separator vertical dark />
          <q-btn flat label="Contatos" class="text-white" />
          <q-separator vertical dark />
          <q-btn flat label="Pedidos" class="text-white" />
        </div>
      </div>

      <!-- Espaço para jogar o usuário para direita -->
      <q-space />

      <!-- Usuário e Pedidos -->
      <div class="row items-center q-gutter-md">
        <div class="row items-center">
          <q-icon name="person" size="20px" />
          <span class="q-ml-xs">Olá, <span class="text-purple">João Victor</span></span>
          <q-btn  to="/login" label="Sair" class="text-red q-ml-sm" size="sm" />
        </div>

        <q-btn flat round dense icon="shopping_cart">
          <q-badge color="orange" floating>3</q-badge>
        </q-btn>
      </div>

    </q-toolbar>
  </q-header>

   <section class="hero-section">
    <div class="hero-content">
      <h1>Bem-vindo!</h1>
    </div>
  </section>

</template>

<script setup>
</script>

<style scoped>
.q-toolbar {
  padding: 0 20px;
}

.custom-header{
  background-color: #1F1F1F;
  color: #FFFF;
}

.hero-section {
  width: 100%;
  height: 350px; /* ajusta conforme necessário */
  background: url('../assets/burger-bg.svg') no-repeat center center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: flex-end; /* joga o texto para a direita */
  padding: 20px;

  h1 {
    color: white;
    font-family: 'Road Rage', Regular;
    position: relative;
    right: 25vh;
  }
}
</style>
