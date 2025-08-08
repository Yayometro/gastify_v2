
import { useTheme } from '@/providers/theme-provider';

export const BackgroundAura = () => {
  const { theme } = useTheme();

  const backgroundStyle = {
    dark: {
      backgroundImage: `
        radial-gradient(ellipse at top left, rgba(140, 48, 232, 0.2), transparent 50%),
        radial-gradient(ellipse at bottom right, rgba(0, 172, 235, 0.1), transparent 50%)
      `,
    },
    light: {
      backgroundImage: `
        radial-gradient(ellipse at top left, rgba(140, 48, 232, 0.2), transparent 60%),
        radial-gradient(ellipse at bottom right, rgba(0, 172, 235, 0.15), transparent 60%)
      `,
    }
  };

  return (
    <div
      className="fixed inset-0 -z-10 transition-all duration-500"
      style={theme === 'dark' ? backgroundStyle.dark : backgroundStyle.light}
    />
  );
};