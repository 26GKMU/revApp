<template>
  <div class="frame">
    <div class="contents">
      <div id="board">
        <table>
          <tr v-for="(row, y) in board.stones" :key="y">
            <td v-for="(cell, x) in row" :key="x">
              <span v-if="cell === 1">⚫</span>
              <span v-else-if="cell === 2">⚪</span>
              <span v-else-if="board.blackCanPlace[y][x] || board.whiteCanPlace[y][x]"></span>
            </td>
          </tr>
        </table>
      </div>
    </div>
    <div class="sider">
      <p>aaa</p>
    </div>
  </div>
</template>

<script>
  import { useBoard } from './useBoard'
  export default {
    setup() {
      const { board, resetBoard } = useBoard()
      return { board, resetBoard }
    },
    name: 'OthelloGame',

    mounted(){
      const board = document.getElementById("board")
      const tileSize = Math.floor((Math.min(document.documentElement.clientHeight,document.body.offsetWidth)-60)/80)*10
      board.style.width  = tileSize * 8 + "px"
      board.style.height = tileSize * 8 + "px"
     }
  }
</script>

<style scoped>
  .frame {
    display: inline-flex;
    height: 100%
  }
  .contents{
    background-color: #338833;
  }
</style>
