    import { reactive } from 'vue'

    export function useBoard() {
      const board = reactive({
        stones: Array(8).fill(null).map(() => Array(8).fill(0)), // 0:none, 1:black, 2:white
        whitePlaceable: Array(8).fill(null).map(() => Array(8).fill(false)),
        blackPlaceable: Array(8).fill(null).map(() => Array(8).fill(false)),
        turn: 1,
      })
      const gameStatus = reactive({
        black: "player",
        white: "AI",
        level: "middle",
        log: []
      })

      const nextSquares =[
        { dy: -1, dx: -1 }, { dy: -1, dx: 0 }, { dy: -1, dx: 1 },
        { dy:  0, dx: -1 },                    { dy:  0, dx: 1 },
        { dy:  1, dx: -1 }, { dy:  1, dx: 0 }, { dy:  1, dx: 1 }
      ]

      function checkPlaceableStone(y,x,color) {
        return nextSquares.some(({dy,dx}) => {
          let ny = y+dy
          let nx = x+dx
          if(nx < 0 || nx > 7 || ny < 0 || ny > 7) return false
          if(board.stones[ny][nx] === 0 || board.stones[ny][nx] === color) return false

          let next = 2;
          while(x + dx*next >= 0 &&
                x + dx*next <= 7 &&
                y + dy*next >= 0 &&
                y + dy*next <= 7
          ){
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

      function checkPlaceableAll(){
        for(let y=0; y<8; y++){
          for(let x=0; x<8; x++){
            board.blackPlaceable[y][x] = checkPlaceableStone(y, x, 1)
            board.whitePlaceable[y][x] = checkPlaceableStone(y, x, 2)
          }
        }
      }

      function reverseStones(y,x){
        const reverses = nextSquares.map(({dy,dx})=>{
          let next = 1
          let rev =[]
          while(x + dx*next >= 0 &&
                x + dx*next <= 7 &&
                y + dy*next >= 0 &&
                y + dy*next <= 7
          ){
            const cx = x + dx*next
            const cy = y + dy*next
            if(cx < 0 || cx > 7 || cy < 0 || cy > 7) break
            if(board.stones[cy][cx]===0) break
            if(board.stones[cy][cx]===board.turn) return rev
            rev.push({y: cy,x: cx})
            next++
          }
        })
        console.log(reverses)
        reverses.map((r)=>{
          console.log("type: ",typeof r,r)
          if(typeof r !== "undefined" && r.length > 0){
            r.map(({y,x})=> board.stones[y][x] = board.turn)
          }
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
        checkPlaceableAll()
        board.turn = 1
      }

      function setStone(y,x){
        board.stones[y][x] = board.turn
        reverseStones(y,x)
        checkPlaceableAll()
        board.turn = 3 - board.turn
      }

      return { board, gameStatus, resetBoard, setStone }
    }