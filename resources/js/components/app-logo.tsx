import { MapPin } from 'lucide-react';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-primary-500 text-white">
                <MapPin className="size-5 fill-current" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-bold text-gray-900 dark:text-gray-100 text-lg">
                    FOODPOINT
                </span>
            </div>
        </>
    );
}
