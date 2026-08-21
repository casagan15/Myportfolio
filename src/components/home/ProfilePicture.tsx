interface ProfilePictureProps {
  src?: string;
  alt?: string;
}

export default function ProfilePicture({
  src = "/profile.jpg",
  alt = "Profile picture",
}: ProfilePictureProps) {
  return (
    <div className="flex justify-center items-center w-full px-4 sm:px-0">
      <div className="relative h-40 w-40 sm:h-56 sm:w-56 md:h-72 md:w-72 rounded-full overflow-hidden border-4 border-gray-300 shadow-2xl bg-[#14161a]">
        {/* image */}
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  );
}
