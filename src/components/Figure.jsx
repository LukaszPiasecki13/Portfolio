export default function Figure({ image, sizes, lazy = true }) {
  const { name, width, height, alt, caption } = image;
  return (
    <figure className="figure">
      <img
        src={`/images/${name}-1440.webp`}
        srcSet={`/images/${name}-720.webp 720w, /images/${name}-1440.webp 1440w`}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={lazy ? "lazy" : undefined}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
