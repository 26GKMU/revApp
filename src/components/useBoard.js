  import { reactive } from 'vue'

  export function useBoard() {
    const board = reactive({
      stones: Array(8).fill(null).map(() => Array(8).fill(0)), // 0:none, 1:black, 2:white
      whitePlaceable: Array(8).fill(null).map(() => Array(8).fill(false)),
      blackPlaceable: Array(8).fill(null).map(() => Array(8).fill(false)),
    })

    const nextSquares =[
      { dy: -1, dx: -1 }, { dy: -1, dx: 0 }, { dy: -1, dx: 1 },
      { dy:  0, dx: -1 },                    { dy:  0, dx: 1 },
      { dy:  1, dx: -1 }, { dy:  1, dx: 0 }, { dy:  1, dx: 1 }
    ]

    function checkPlaceableStone(x,y,color) {
      return nextSquares.some(({dx,dy}) => {
        let ny = y+dy
        let nx = x+dx
        if(nx < 0 || nx > 7 || ny < 0 || ny > 7) return false
        if(board.stones[ny][nx] === 0 || board.stones[ny][nx] === color) return false

        let next = 2;
        while(x + dx*next >= 0 && x + dx*next <= 7 && y + dy*next >= 0 && y + dy*next >= 7){
          const cx = x + dx*next
          const cy = y + dy*next
          if(cx < 0 || cx > 7 || cy < 0 || cy > 7) break
          if(board.stones[cy][cx]===0) break
          if(board.stones[cy][cx]===color) return true
          next++
        }
        return false;
      })
    }

    function resetBoard() {
      board.stones = Array(8).fill(null).map(() => Array(8).fill(0))
      board.stones[3][3] = 2
      board.stones[4][4] = 2
      board.stones[3][4] = 1
      board.stones[4][3] = 1
      board.blackPlaceable = Array(8).fill(null).map(() => Array(8).fill(false))
      board.whitePlaceable = Array(8).fill(null).map(() => Array(8).fill(false))
      for(let y=0; y<8; y++){
        for(let x=0; x<8; x++){
          board.blackPlaceable[y][x] = checkPlaceableStone(x, y, 1)
          board.whitePlaceable[y][x] = checkPlaceableStone(x, y, 2)
        }
      }
    }

    return { board, resetBoard }
  }