<template>
  <Othello />
</template>

<script>
import Othello from './components/OthelloGame.vue'

export default {
  name: 'App',
  components: {
    Othello
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
  height: 100%;
}
</style>
