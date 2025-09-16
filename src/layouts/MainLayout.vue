<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
export default {
  name: 'MainLayout'
}
</script>

<style lang="scss">
body {
  margin: 0;
  padding: 0;
  font-family: 'Roboto', sans-serif;
}

.q-page {
  display: flex !important;
}
</style>
