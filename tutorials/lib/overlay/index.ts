interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** What the recording calls inside the page. */
interface OverlayApi {
  showCaption: (text: string, step: number) => void;
  spotlight: (box: Box | null) => void;
  showTitleCard: (title: string, subtitle: string) => void;
  hideTitleCard: () => void;
}

declare global {
  interface Window {
    tutorial?: OverlayApi;
  }
}

// Runs inside the page, so it can only use what is passed in: the cursor, ripple and captions.
interface Settings {
  css: string;
  cursorSvg: string;
  phoneWidth: number;
  screen: Record<'phone' | 'wide', { captionBottom: number }>;
}

function overlay({ css, cursorSvg, phoneWidth, screen }: Settings) {
  // Declared here because the page only receives this function's source.
  const FALLBACK_CAPTION_HEIGHT = 80;
  const CAPTION_CLEARANCE = 16;
  // How far the spotlight reaches around its target.
  const SPOT_PADDING = 8;
  // Offset of the arrow tip inside the cursor drawing.
  const TIP = { x: 3, y: 2 };
  const RIPPLE_MS = 900;

  const element = (tag: string, id = '') => {
    const node = document.createElement(tag);
    if (id) node.id = id;
    return node;
  };

  const install = () => {
    if (document.getElementById('tut-cursor')) return;

    const phone = window.innerWidth < phoneWidth;
    const bottom = screen[phone ? 'phone' : 'wide'].captionBottom;
    document.documentElement.classList.toggle('tut-phone', phone);
    document.documentElement.style.setProperty('--tut-bottom', `${bottom}px`);

    const style = element('style');
    style.textContent = css;

    const cursor = element('div', 'tut-cursor');
    cursor.innerHTML = cursorSvg;

    const caption = element('div', 'tut-caption');
    const spot = element('div', 'tut-spot');
    const card = element('div', 'tut-card');
    const cardTitle = element('b');
    const cardSubtitle = element('span');
    card.append(cardTitle, cardSubtitle);

    document.documentElement.append(style, card, spot, cursor, caption);

    const fillCaption = (text: string, step: number) => {
      caption.replaceChildren();
      if (!text) return;

      const badge = element('i');
      badge.textContent = String(step);
      const label = element('span');
      label.textContent = text;
      caption.append(badge, label);
    };

    const showCaption = (text: string, step: number) => {
      // The caption has to outlive a full page load.
      sessionStorage.setItem('tut-caption', JSON.stringify([text, step]));
      fillCaption(text, step);

      // Reading the width restarts the entry animation.
      caption.classList.remove('tut-in', 'tut-top');
      void caption.offsetWidth;
      caption.classList.add('tut-in');
    };

    const spotlight = (box: Box | null) => {
      spot.style.opacity = box ? '1' : '0';
      if (!box) return;

      // The caption moves up when it would sit on the thing being clicked.
      const height = caption.offsetHeight || FALLBACK_CAPTION_HEIGHT;
      const captionTop =
        window.innerHeight - bottom - height - CAPTION_CLEARANCE;
      caption.classList.toggle('tut-top', box.y + box.height > captionTop);

      spot.style.left = `${box.x - SPOT_PADDING}px`;
      spot.style.top = `${box.y - SPOT_PADDING}px`;
      spot.style.width = `${box.width + 2 * SPOT_PADDING}px`;
      spot.style.height = `${box.height + 2 * SPOT_PADDING}px`;
    };

    const showTitleCard = (title: string, subtitle: string) => {
      cardTitle.textContent = title;
      cardSubtitle.textContent = subtitle;
      card.style.opacity = '1';
      cursor.style.opacity = '0';
    };

    const hideTitleCard = () => {
      card.style.opacity = '0';
      cursor.style.opacity = '1';
    };

    window.tutorial = {
      showCaption,
      spotlight,
      showTitleCard,
      hideTitleCard,
    };

    const follow = (event: MouseEvent) => {
      cursor.style.left = `${event.clientX - TIP.x}px`;
      cursor.style.top = `${event.clientY - TIP.y}px`;
    };

    const ripple = (event: MouseEvent) => {
      const wave = element('div');
      wave.className = 'tut-ripple';
      wave.style.left = `${event.clientX}px`;
      wave.style.top = `${event.clientY}px`;
      document.documentElement.appendChild(wave);
      setTimeout(() => wave.remove(), RIPPLE_MS);
    };

    window.addEventListener('mousemove', follow, true);
    window.addEventListener('mousedown', ripple, true);

    const [text, step] = JSON.parse(
      sessionStorage.getItem('tut-caption') || '["", 0]',
    ) as [string, number];
    fillCaption(text, step);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
}

export default overlay;
