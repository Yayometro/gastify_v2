import  { useState } from 'react';
import { EyeIcon, EyeOffIcon } from '@/assets/icons/icons';
import { useTranslation } from 'react-i18next';

export const PasswordInput = () => {
    const [showPassword, setShowPassword] = useState(false);
    const { t } = useTranslation();

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-600 dark:text-gray-300">{t('passwordLabel')}</label>
            <div className="relative mt-2">
                <input 
                    type={showPassword ? 'text' : 'password'} 
                    name="password" 
                    id="password" 
                    className="block w-full bg-gray-50 dark:bg-[#2F3142] border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 pr-12" 
                    placeholder="•••••••••" 
                    required 
                />
                <button 
                    type="button" 
                    onClick={togglePasswordVisibility} 
                    className="absolute inset-y-0  cursor-pointer right-0 flex items-center px-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 border-l border-gray-200 dark:border-gray-600"
                >
                    {showPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
            </div>
        </div>
    );
};