export function ChoDevBadge() {
  return (
    <div className="flex justify-center py-6">
      <iframe
        src="https://chodev.pro/embed/badge/zuniqo-beta?theme=light"
        width={250}
        height={54}
        scrolling="no"
        loading="lazy"
        referrerPolicy="origin"
        title="Featured on Chợ Dev"
        style={{
          border: 'none',
          overflow: 'hidden',
          borderRadius: 14,
          background: 'transparent',
        }}
      />
    </div>
  );
}