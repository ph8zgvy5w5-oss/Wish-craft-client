export default function VisionBoard({ wish }) {
  return (
    <div>
      {wish.image && (
        <img src={wish.image} alt={wish.title} />
      )}
      <span>{wish.category}</span>
    </div>
  )
};