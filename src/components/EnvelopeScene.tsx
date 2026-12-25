import { useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { config } from "../config";
import { formatHeartDate } from "../dates";
import { assetFiles, layout, type LayerBox, type LayerId } from "../layout";
import { Asset } from "./Asset";

type LayoutState = Record<LayerId, LayerBox>;

const layeredIds: LayerId[] = [
  "envelopeBack",
  "card",
  "frame",
  "flowerPaper",
  "heart",
  "envelopeFront",
  "seal",
  "bouquet",
];

function cloneLayout(): LayoutState {
  const next = {} as LayoutState;
  (Object.keys(layout) as LayerId[]).forEach((id) => {
    next[id] = { ...layout[id] };
  });
  return next;
}

function boxStyle(box: LayerBox) {
  return {
    left: `${box.left}%`,
    width: `${box.width}%`,
    top: `${box.top}%`,
    zIndex: box.z,
  };
}

type EnvelopeSceneProps = {
  debugActions?: {
    onSlow: () => void;
    onPause: () => void;
    onRewind: () => void;
  };
};

export function EnvelopeScene({ debugActions }: EnvelopeSceneProps) {
  const debug =
    import.meta.env.DEV && new URLSearchParams(window.location.search).get("debug") === "1";
  const sceneRef = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<LayoutState>(cloneLayout);
  const heartDate = useMemo(() => formatHeartDate(config.dateISO), []);
  const ids = config.useLayers ? layeredIds : (["envelopeFull"] as LayerId[]);

  const startDrag = (id: LayerId, event: PointerEvent<HTMLDivElement>) => {
    if (!debug || !sceneRef.current) return;
    event.preventDefault();
    const scene = sceneRef.current.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const origin = boxes[id];

    const move = (moveEvent: globalThis.PointerEvent) => {
      const left = origin.left + ((moveEvent.clientX - startX) / scene.width) * 100;
      const top = origin.top + ((moveEvent.clientY - startY) / scene.height) * 100;
      setBoxes((current) => ({
        ...current,
        [id]: { ...current[id], left: round(left), top: round(top) },
      }));
    };

    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const startResize = (id: LayerId, event: PointerEvent<HTMLSpanElement>) => {
    if (!debug || !sceneRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    const scene = sceneRef.current.getBoundingClientRect();
    const startX = event.clientX;
    const origin = boxes[id];

    const move = (moveEvent: globalThis.PointerEvent) => {
      const width = Math.max(4, origin.width + ((moveEvent.clientX - startX) / scene.width) * 100);
      setBoxes((current) => ({
        ...current,
        [id]: { ...current[id], width: round(width) },
      }));
    };

    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const copyValues = async () => {
    const payload = ids
      .map((id) => {
        const box = boxes[id];
        return `  ${id}: { left: ${box.left}, width: ${box.width}, top: ${box.top}, z: ${box.z} },`;
      })
      .join("\n");
    await navigator.clipboard.writeText(`export const layout = {\n${payload}\n};`);
  };

  return (
    <>
      <div className="scene" ref={sceneRef} aria-label="Açık davetiye zarfı">
        {config.useLayers ? (
          <>
            <Layer
              id="envelopeBack"
              box={boxes.envelopeBack}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-static"
            >
              <Asset file={assetFiles.envelopeBack} alt="Açık zarfın arka yüzü" />
            </Layer>

            <Layer
              id="card"
              box={boxes.card}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-static"
            >
              <Asset file={assetFiles.card} alt="" />
              <div className="card-copy">
                <p className="card-name">{config.cardName1}</p>
                <p className="card-amp">&</p>
                <p className="card-name">{config.cardName2}</p>
              </div>
            </Layer>

            <Layer
              id="frame"
              box={boxes.frame}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-frame"
            >
              <div className="frame-stack">
                <div className="photo-slot">
                  <Asset file={assetFiles.photo} alt={`${config.name1} ve ${config.name2}`} />
                </div>
                <Asset file={assetFiles.frame} alt="" />
              </div>
            </Layer>

            <Layer
              id="flowerPaper"
              box={boxes.flowerPaper}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-flower"
            >
              <Asset file={assetFiles.flowerPaper} alt="Kâğıt çiçek" />
            </Layer>

            <Layer
              id="heart"
              box={boxes.heart}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-heart"
            >
              <Asset file={assetFiles.heart} alt="" />
              <div className="heart-date anim-heart-date">{heartDate}</div>
            </Layer>

            <Layer
              id="envelopeFront"
              box={boxes.envelopeFront}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-static"
            >
              <Asset file={assetFiles.envelopeFront} alt="Zarfın ön cebi" />
            </Layer>

            <Layer
              id="seal"
              box={boxes.seal}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="anim-seal"
            >
              <Asset file={assetFiles.seal} alt="" />
              <div className="seal-initials">
                {config.initials[0]} & {config.initials[1]}
              </div>
            </Layer>

            <Layer
              id="bouquet"
              box={boxes.bouquet}
              debug={debug}
              onDrag={startDrag}
              onResize={startResize}
              className="bouquet anim-bouquet"
            >
              <Asset file={assetFiles.bouquet} alt="Beyaz çiçek buketi" />
            </Layer>
          </>
        ) : (
          <Layer
            id="envelopeFull"
            box={boxes.envelopeFull}
            debug={debug}
            onDrag={startDrag}
            onResize={startResize}
            className="anim-full"
          >
            <Asset file={assetFiles.envelopeFull} alt="Açık davetiye zarfı" />
          </Layer>
        )}
      </div>

      {debug ? (
        <aside className="debug-panel">
          {debugActions ? (
            <>
              <button type="button" onClick={debugActions.onSlow}>
                0.25x
              </button>
              <button type="button" onClick={debugActions.onPause}>
                Durdur
              </button>
              <button type="button" onClick={debugActions.onRewind}>
                Başa sar
              </button>
            </>
          ) : null}
          <button type="button" onClick={copyValues}>
            Değerleri kopyala
          </button>
          <pre>
            {ids
              .map((id) => {
                const box = boxes[id];
                return `${id}: left ${box.left}  width ${box.width}  top ${box.top}`;
              })
              .join("\n")}
          </pre>
        </aside>
      ) : null}
    </>
  );
}

function Layer({
  id,
  box,
  debug,
  onDrag,
  onResize,
  className,
  children,
}: {
  id: LayerId;
  box: LayerBox;
  debug: boolean;
  onDrag: (id: LayerId, event: PointerEvent<HTMLDivElement>) => void;
  onResize: (id: LayerId, event: PointerEvent<HTMLSpanElement>) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`layer ${debug ? "is-debug" : ""} ${className ?? ""}`.trim()}
      style={boxStyle(box)}
      onPointerDown={debug ? (event) => onDrag(id, event) : undefined}
    >
      {children}
      {debug ? <span className="resize-handle" onPointerDown={(event) => onResize(id, event)} /> : null}
    </div>
  );
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}
