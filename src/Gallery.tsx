import { MouseEvent } from "react";
import { Image } from "./Image";
import { useContainerWidth } from "./useContainerWidth";
import { buildLayoutFlat } from "./buildLayout";
import { Image as ImageInterface, GalleryProps } from "./types";
import * as styles from "./styles";

export const Gallery = <T extends ImageInterface>({
  images,
  sections,
  id = "ReactGridGallery",
  enableImageSelection = true,
  onSelect = () => { },
  rowHeight = 180,
  maxRows,
  margin = 2,
  defaultContainerWidth = 0,
  onClick = () => { },
  tileViewportStyle,
  thumbnailStyle,
  tagStyle,
  thumbnailImageComponent,
  thumbnailBackground,
}: GalleryProps<T>): JSX.Element => {
  const { containerRef, containerWidth } = useContainerWidth(
    defaultContainerWidth
  );

  const handleSelect = (index: number, item: any, event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    onSelect(index, item, event);
  };

  const handleClick = (index: number, item: any, event: MouseEvent<HTMLElement>) => {
    onClick(index, item, event);
  };

  const renderImages = (imagesToRender: T[]) => {
    const thumbnails = buildLayoutFlat<T>(imagesToRender, {
      containerWidth,
      maxRows,
      rowHeight,
      margin,
    });
    return (
      <div style={styles.gallery}>
        {thumbnails.map((item, index) => (
          <Image
            key={item.key || index}
            item={item}
            index={index}
            margin={margin}
            height={rowHeight}
            isSelectable={enableImageSelection}
            onClick={handleClick}
            onSelect={handleSelect}
            tagStyle={tagStyle}
            tileViewportStyle={tileViewportStyle}
            thumbnailStyle={thumbnailStyle}
            thumbnailImageComponent={thumbnailImageComponent}
            thumbnailBackground={thumbnailBackground}
          />
        ))}
      </div>
    );
  };

  if (sections) {
    return (
      <div id={id} className="ReactGridGallery" ref={containerRef}>
        {sections.map((section, index) => (
          <div key={index}>
            {section.header}
            {renderImages(section.images)}
            {section.footer}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div id={id} className="ReactGridGallery" ref={containerRef}>
      {renderImages(images)}
    </div>
  );
};

Gallery.displayName = "Gallery";
