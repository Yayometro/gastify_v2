

import { Link } from 'react-router-dom';
import { useTheme } from '@/providers/theme-provider';
import { GoogleIcon } from '@/assets/icons/icons';
import { PasswordInput } from '@/components/inputs/input-password/input-password';
import { AuthCard } from '@/components/cards/auth-card/auth-card';
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const buttonClasses = theme === 'dark'
    ? 'text-white bg-gradient-to-r from-[#d261f5] to-[#1fcef9]'
    : 'text-white bg-gradient-to-r from-[#8c30e8] to-[#00aceb]';
  
  const buttonShadow = theme === 'dark'
    ? { boxShadow: '0px 0px 48px 0px rgba(31, 206, 249, 0.35)' }
    : { boxShadow: '0px 0px 48px 0px rgba(0, 172, 235, 0.35)' };

  return (
    <AuthCard title={t("registerTitle")}>
      <form action="#">
        <div className="space-y-6">
          <div>
            <label htmlFor="username" className="text-sm font-medium text-gray-600 dark:text-gray-300">{t("usernameLabel")}</label>
            <input type="text" name="username" id="username" className="mt-2 block w-full bg-gray-50 dark:bg-[#2F3142] border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500" required />
          </div>
          <div>
            <label htmlFor="name" className="text-sm font-medium text-gray-600 dark:text-gray-300">{t("nameLabel")}</label>
            <input type="text" name="name" id="name" className="mt-2 block w-full bg-gray-50 dark:bg-[#2F3142] border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500" required />
          </div>
          <div>
            <label htmlFor="register-email" className="text-sm font-medium text-gray-600 dark:text-gray-300">{t("emailLabel")}</label>
            <input type="email" name="register-email" id="register-email" className="mt-2 block w-full bg-gray-50 dark:bg-[#2F3142] border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500" required />
          </div>
          <PasswordInput />
        </div>
        <div className="mt-8">
          <button type="submit" className={`w-full font-medium cursor-pointer rounded-2xl px-8 py-3 text-center transition-all duration-300 transform hover:scale-105 ${buttonClasses}`} style={buttonShadow}>{t("registerButton")}</button>
        </div>
        <div className="flex items-center my-8">
          <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
          <span className="mx-4 text-xs font-medium text-gray-400 dark:text-gray-500">{t("or")}</span>
          <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
        </div>
        <div>
          <button type="button" className="w-full flex items-center cursor-pointer justify-center gap-2 border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-medium rounded-xl px-5 py-3 text-center text-sm hover:bg-gray-100 dark:hover:bg-[#2F3142] focus:ring-4 focus:outline-none focus:ring-gray-200 dark:focus:ring-gray-700 transition-colors duration-300">
            <GoogleIcon className="w-5 h-5" />
            <span>{t("continueWithGoogle")}</span>
          </button>
        </div>
      </form>
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t("hasAccount")}
          <Link to="/auth/login" className="font-semibold text-violet-500 hover:underline">{t("signIn")}</Link>
        </p>
      </div>
    </AuthCard>
  );
}
