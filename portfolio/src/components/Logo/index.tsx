import { COLORS } from "@/theme/colors";
import Text from "@/components/Text";

const Logo = ({
  size = 36,
  fullLogo = false,
}: {
  size?: number;
  fullLogo?: boolean;
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={COLORS.primaryLight} />
            <stop offset="100%" stopColor={COLORS.secondary} />
          </linearGradient>
        </defs>

        <circle cx="50" cy="50" r="48" fill="url(#brandGrad)" />

        <path
          d="M60 28
             C48 22, 30 26, 30 38
             C30 50, 70 46, 70 62
             C70 78, 42 80, 30 70"
          stroke={COLORS.textPrimary}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {fullLogo && (
        <Text as="h3" size={20} color="primary">
          Portfolio
        </Text>
      )}
    </div>
  );
};

export default Logo;
