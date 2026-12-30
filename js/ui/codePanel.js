/*
 * codePanel.js
 * Purpose: Displays an algorithm's pseudocode lines and highlights the
 *          line matching the current step.
 * Owner: Ampoti
 * Contract: reads `line` from the current step object (see js/contract.md)
 *           and the pseudocode lines array from js/content/<algorithm>.js.
 *
 * TODO(Ampoti):
 *  - Mount into #pseudocode-panel
 *  - Render pseudocode lines from the active algorithm's content module
 *  - On each step, highlight the line matching step.line
 *  - See T75: add a Pseudocode / Java / Python tab toggle above the list,
 *    reading the new content.code.java / content.code.python fields from
 *    T74. Java/Python panes are static (no current-line highlight) per
 *    T74's scope decision — only the pseudocode pane highlights step.line.
 */

export function createCodePanel( container, lines ) {
  // TODO: implement
  const list= document.createElement('ol');
  for (const line of lines) {
    const item= document.createElement('li');
    item.textContent= line;
    list.appendChild(item);
  }
  container.appendChild(list);

function highlightLine(lineNumber) {
  const items= container.querySelectorAll('li');
  items.forEach((item, index) => {
    if (index + 1 === lineNumber) {
      item.classList.add('current-line');
    } else {
      item.classList.remove('current-line');
    }
  });
  
 }
 
return {
  highlightLine};
}