def minimax(board, isMax, max_num, min_num):
    if win(board) == max_num:
        return 1
    if win(board) == min_num:
        return -1
    if isFull(board):
            return 0

    score = 2

    if isMax:
        score = -2

    for i in range(len(board)):
        for j in range(len(board[0])):
            if board[i][j] == 0:
                if isMax:
                    board[i][j] = max_num
                else:
                    board[i][j] = min_num
                
                val = minimax(board, not isMax, max_num, min_num)

                if isMax:
                    score = max(score, val)
                else:
                    score = min(score, val)
            
                board[i][j] = 0

    return score

def isFull(board):
    for i in range(len(board)):
        for j in range(len(board[0])):
            if board[i][j] == 0:
                return False
    return True

def win(board):
    for i in range(3):
        if board[i][0] != -1 and (board[i][0] == board[i][1] == board[i][2]):
            return board[i][0]

        if board[0][i] != -1 and (board[0][i] == board[1][i] == board[2][i]):
            return board[0][i]

    if board[0][0] != -1 and (board[0][0] == board[1][1] == board[2][2]):
        return board[0][0]

    if board[0][2] != -1 and (board[0][2] == board[1][1] == board[2][0]):
        return board[0][2]
  
    return 0