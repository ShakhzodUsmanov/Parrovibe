import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#06110D",
          borderRadius: 40,
        }}
      >
        <svg
          width="124"
          height="124"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 25C6 15.6112 13.6112 8 23 8V13.5C16.6487 13.5 11.5 18.6487 11.5 25H6Z"
            fill="#9EB0A6"
          />
          <path
            d="M6 8H17C21.6944 8 25.5 11.8056 25.5 16.5C25.5 21.1944 21.6944 25 17 25H14.5V19.8H16.8C18.6225 19.8 20.1 18.3225 20.1 16.5C20.1 14.6775 18.6225 13.2 16.8 13.2H6V8Z"
            fill="#F4F7F5"
          />
          <circle cx="24.5" cy="8.5" r="2.6" fill="#FF6B35" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
