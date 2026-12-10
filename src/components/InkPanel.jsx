import { useState } from 'react';
import Button from './Button';
import Icon from './Icon';

const keyboardPositions = [[5, 4], [3, 3], [7, 5], [2, 6], [8, 2]];
const area = { columns: 10, rows: 7 };

export default function InkPanel() {
  const [marks, setMarks] = useState([]);
  const [message, setMessage] = useState('');

  function addMark(x, y) {
    if (marks.some(mark => mark.x === x && mark.y === y)) {
      setMessage('Já há uma gota nesta posição.');
      return;
    }
    setMarks(previous => [...previous, { x, y }]);
    setMessage('Gota adicionada ao painel.');
  }

  function addNextMark() {
    const next = keyboardPositions.find(([x, y]) => !marks.some(mark => mark.x === x && mark.y === y));
    if (next) addMark(...next);
    else setMessage('Limpe o painel para começar de novo.');
  }

  function paintAtPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(area.columns - 1, Math.floor((event.clientX - bounds.left) / bounds.width * area.columns));
    const y = Math.min(area.rows - 1, Math.floor((event.clientY - bounds.top) / bounds.height * area.rows));
    addMark(Math.max(x, 0), Math.max(y, 0));
  }

  return (
    <section className="ink-panel" aria-label="Estudo interativo de tinta">
      <div className="ink-board" onClick={paintAtPointer} aria-hidden="true">
        <div className="board-axis board-axis-x" /><div className="board-axis board-axis-y" />
        <div className="ink-orbit" />
        <div className="pixel-drop"><div className="drop-light" /></div>
        {marks.map(({ x, y }, index) => (
          <i className="ink-mark" key={x + '-' + y}
            style={{ '--x': x, '--y': y, '--intensity': (index % 3 + 2) / 4 }} />
        ))}
      </div>
      <div className="ink-controls">
        <div className="ink-label"><Icon name="code" size={17} /> Estudo interativo de tinta</div>
        <div className="ink-buttons">
          <Button onClick={addNextMark}>Pingar tinta</Button>
          <Button aria-label="Limpar painel" title="Limpar painel" disabled={!marks.length}
            onClick={() => { setMarks([]); setMessage('Painel limpo.'); }}>
            <Icon name="reset" size={17} />
          </Button>
        </div>
      </div>
      <p className="sr-only" role="status">{message}</p>
    </section>
  );
}
