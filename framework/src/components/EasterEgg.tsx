import { useState } from 'react';

export function EasterEgg() {
  const [visible, setVisible] = useState(false);
  return (
    <button type="button" className="easter-egg" title="Тс... нажми на меня" onClick={() => setVisible((v) => !v)}>
      <img src="/picture.jpg" alt="Портрет мальчика с яблоком" className="egg-img" hidden={visible} />
      <p className="egg-text" hidden={!visible}>
        ПОСЛЕДНЯЯ ВОЛЯ МАДАМ Д.<br />
        Я, Селина Дезгофф-унд-Таксис, отменяю все прежние завещания.<br />
        Все мое состояние, замок и отель «Гранд Будапешт» я безраздельно завещаю единственному достойному человеку — месье Густаву Эйч.<br />
        14 октября 1932 г.<br />
      </p>
    </button>
  );
}