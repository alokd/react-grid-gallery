import { useState, MouseEvent } from "react";
import { CheckButton } from "./CheckButton";
import { ImageExtended, ImageProps } from "./types";
import * as styles from "./styles";
import { getStyle } from "./styles";

export const Image = <T extends ImageExtended>({
  item,
  thumbnailImageComponent: ThumbnailImageComponent,
  isSelectable = true,
  thumbnailStyle,
  tagStyle,
  tileViewportStyle,
  margin,
  index,
  onSelect,
  onClick,
  thumbnailBackground,
}: ImageProps<T> & { thumbnailBackground?: string }): JSX.Element => {
  const styleContext = { item };

  const [hover, setHover] = useState(false);

  // If item has sub-images, render them in a tiled layout
  if (item.images && item.images.length > 0) {
    const subImages = item.images;
    const isTwoByTwo = subImages.length === 4;
    const isOneByTwo = subImages.length === 2 && item.width > item.height; // Horizontal split
    const isTwoByOne = subImages.length === 2 && item.width < item.height; // Vertical split

    // Simple flex/grid layout for tiles
    return (
      <div
        className="ReactGridGallery_tile"
        style={styles.galleryItem({ margin, thumbnailBackground })}
      >
        <div
          style={{
            ...getStyle(tileViewportStyle, styles.tileViewport, styleContext),
            display: "flex",
            flexWrap: "wrap",
            width: item.viewportWidth,
            height: item.scaledHeight,
          }}
        >
          {subImages.map((subItem, i) => (
            <div
              key={i}
              style={{
                width: isTwoByOne ? "100%" : "50%",
                height: isOneByTwo ? "100%" : "50%",
                backgroundImage: `url(${subItem.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxSizing: "border-box",
                borderRight:
                  (isTwoByTwo && i % 2 === 0) || (isOneByTwo && i === 0)
                    ? "2px solid transparent"
                    : "none",
                borderBottom:
                  (isTwoByTwo && i < 2) || (isTwoByOne && i === 0)
                    ? "2px solid transparent"
                    : "none",
                backgroundClip: "content-box",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  const thumbnailProps = {
    key: index,
    "data-testid": "grid-gallery-item_thumbnail",
    src: item.src,
    alt: item.alt ? item.alt : "",
    title: typeof item.caption === "string" ? item.caption : null,
    style: getStyle(thumbnailStyle, styles.thumbnail, styleContext),
  };

  const handleCheckButtonClick = (event: MouseEvent<HTMLElement>) => {
    if (!isSelectable) {
      return;
    }
    onSelect(index, item, event);
  };

  const handleViewportClick = (event: MouseEvent<HTMLElement>) => {
    onClick(index, item, event);
  };

  const thumbnailImageProps = {
    item,
    index,
    margin,
    onSelect,
    onClick,
    isSelectable,
    tileViewportStyle,
    thumbnailStyle,
    tagStyle,
  };

  return (
    <div
      className="ReactGridGallery_tile"
      data-testid="grid-gallery-item"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={styles.galleryItem({ margin, thumbnailBackground })}
    >
      <div
        className="ReactGridGallery_tile-icon-bar"
        style={styles.tileIconBar}
      >
        <CheckButton
          isSelected={item.isSelected}
          isVisible={item.isSelected || (isSelectable && hover)}
          onClick={handleCheckButtonClick}
        />
      </div>

      {!!item.tags && (
        <div
          className="ReactGridGallery_tile-bottom-bar"
          style={styles.bottomBar}
        >
          {item.tags.map((tag, index) => (
            <div
              key={tag.key || index}
              title={tag.title}
              style={styles.tagItemBlock}
            >
              <span style={getStyle(tagStyle, styles.tagItem, styleContext)}>
                {tag.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {!!item.customOverlay && (
        <div
          className="ReactGridGallery_custom-overlay"
          style={styles.customOverlay({ hover })}
        >
          {item.customOverlay}
        </div>
      )}

      <div
        className="ReactGridGallery_tile-overlay"
        style={styles.tileOverlay({
          showOverlay: hover && !item.isSelected && isSelectable,
        })}
      />

      <div
        className="ReactGridGallery_tile-viewport"
        data-testid="grid-gallery-item_viewport"
        style={getStyle(tileViewportStyle, styles.tileViewport, styleContext)}
        onClick={handleViewportClick}
      >
        {ThumbnailImageComponent ? (
          <ThumbnailImageComponent
            {...thumbnailImageProps}
            imageProps={thumbnailProps}
          />
        ) : (
          <img {...thumbnailProps} />
        )}
      </div>

      {item.viewportOverlay && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          {item.viewportOverlay}
        </div>
      )}

      {item.thumbnailCaption && (
        <div
          className="ReactGridGallery_tile-description"
          style={styles.tileDescription}
        >
          {item.thumbnailCaption}
        </div>
      )}
    </div>
  );
};
