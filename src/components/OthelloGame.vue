<template>
  <div class="frame">
    <div class="contents">
      <div id="board">
        <table>
          <tr v-for="(row, y) in board.stones" :key="y">
            <td v-for="(cell, x) in row" :key="x" >
              <span v-if="cell === 1" :style="{fontSize: stoneSize}">⚫</span>
              <span v-else-if="cell === 2" :style="{fontSize: stoneSize}">⚪</span>
              <span v-else-if="board.turn === 1 && board.blackPlaceable[y][x]" @click="setStone(y,x)">！</span>
              <span v-else-if="board.turn === 2 && board.whitePlaceable[y][x]" @click="setStone(y,x)">！</span>
            </td>
          </tr>
        </table>
      </div>
    </div>
    <div class="sider">

      <button @click="resetBoard">開始</button>
      <div class="turn">
        <span v-if="board.turn === 1">⚫の番</span>
        <span v-else-if="board.turn === 2">⚪の番</span>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { useBoard } from './useBoard'
  import { ref, onMounted } from "vue";
  const { board, resetBoard ,setStone } = useBoard()
  const stoneSize = ref(30+"px")

  onMounted(()=>{
    const oBoard = document.getElementById("board")
    const tileSize =  Math.floor((Math.min(document.documentElement.clientHeight,document.body.offsetWidth)-60)/80)*10
    stoneSize.value =  tileSize*7/10 +"px"
    oBoard.style.width  = tileSize * 8 + "px"
    oBoard.style.height = tileSize * 8 + "px"
  })

</script>

<style scoped>
  .frame {
    display: inline-flex;
    height: 100%
  }
  .contents{
    background-color: rgba(50, 170, 50, 0.8);
  }
  .sider{
    width: 120px;
    text-align: left;
    padding-left: 20px;
  }
  #board table{
    width: 100%;
    height: 100%;
    border-spacing: 0;
    table-layout: fixed;
  }
  #board td{
    width: 12.5%;
    height: 12.5%;
    padding: 0;
    margin: 0;
    border: 2px solid black;
    justify-content: center;
    align-items: center;
    line-height: 1;
    overflow: hidden;
  }
  #board span{
    display: block;
    margin: auto;
  }
</style>