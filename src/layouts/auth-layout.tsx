
import { Outlet } from 'react-router-dom';
import { BackgroundAura } from '@/components/background-aura/background-aura';
import { LanguageToggle } from '@/components/buttons/button-language-toggle/button-language-toggle';
import { ThemeToggle } from '@/components/buttons/button-theme-toggle/button-theme-toggle';
import { useTheme } from '@/providers/theme-provider';
import { useTranslation } from 'react-i18next';

export default function AuthLayout() {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const logoGradient = theme === 'dark'
    ? 'from-fuchsia-500 via-violet-500 to-cyan-400'
    : 'from-[#8c30e8] to-[#00aceb]';

  return (
    <div className="min-h-screen font-sans relative">
      <BackgroundAura />
      
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <header className="w-full max-w-md mx-auto flex flex-col justify-center items-center mb-6 px-2 text-center">
          <h1 className={`text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${logoGradient}`}>
            Gastify
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {t("subtitle")}
          </p>
        </header>
        {/* Outlet renderiza el componente de la ruta hija (LoginPage o RegisterPage) */}
        <Outlet />
      </div>
    </div>
  );
}