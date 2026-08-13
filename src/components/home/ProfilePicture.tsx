interface ProfilePictureProps {
  src?: string;
  alt?: string;
}

export default function ProfilePicture({
  src = "/profile.jpg",
  alt = "Profile picture",
}: ProfilePictureProps) {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="relative rounded-lg border border-[#2a2e37] shadow-2xl overflow-hidden bg-[#14161a]">
        {/* top bar to keep it consistent with the rest of the theme */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#1c1f26] border-b border-[#2a2e37]">
          <span className="w-3 h-3 rounded-full bg-[#e05a4f]" />
          <span className="w-3 h-3 rounded-full bg-[#e0b04f]" />
          <span className="w-3 h-3 rounded-full bg-[#4fae63]" />
          <span className="ml-3 text-xs text-[#8b8d94] font-mono">profile.jpg</span>
        </div>

        {/* image */}
        <img
          src={src}
          alt={alt}
          width={128}
          height={128}  
          className="w-full aspect-square object-cover"
        />
      </div>
    </div>
  );
}
