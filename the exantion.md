# 1-the youtube part
## hot key
## anki caption
## youtube blocker
## youtube vidoe selecter
# 2-the chess part
## sheet table
### Add: 
 creates a day with its number, games (out of 5), losses, draws and wins.
### Calculation: 
 +20 P.Ps per loss, +10 per draw and −5 per win.
### Lichess games: 
while the P.Ps are above 100, it takes away 10 and adds 1 game.
### Change:
 pick a day and fill only what was wrong. It stays in its place and is recalculated.
### Remove:
 deletes the day you pick.
### Remove all:
 clears the whole table.
### Saving:
 your days are still there after you close the page.

## **What you already have**

- The HTML table and its style
- A working button with `addEventListener`
- Reading an input with `.value`
- Saving with `chrome.storage.local`
- Wins and losses counted from Lichess (puzzles, so keep them separate from the **games** in your sheet)

## **Steps**

1. **Prepare the HTML.** Delete the sample row, give the table body an ID, and add inputs for day, wins, draws and losses, plus an "Add day" button. Load a new file, `table.js`.
2. **Make one day in JS.** Learn **objects** and **arrays**: `{ }` is one day, `[ ]` is the list of days.
3. **Add a day on click.** Read the inputs, turn them into numbers with `Number()`, and `push` the day into the list.
4. **Calculate.** For each day: games = wins + draws + losses, and P.Ps = losses × 20 + draws × 10.
5. **Show the rows.** Use `for...of` to go through the list, and `insertRow()` and `insertCell()` to fill the table.
6. **Show the week total** under the table, adding up every day's P.Ps.
7. **Save and load** the list with `storage.local`.

**Test:** 2 losses and 1 draw should show **3 games** and **50 P.Ps**.

The 100 limit, the carry-over, the random games and the YouTube block come **after** the sheet works.

Start with **steps 1 and 2** and send me your HTML and `table.js`.