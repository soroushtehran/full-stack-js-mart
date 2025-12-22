declare module "*.jpg";
declare module "*.JPG";
declare module "*.jpeg";
declare module "*.png";
declare module "*.PNG";
declare module "*.gif";
declare module "*.svg";

interface ImportMetaEnv {
    readonly VITE_API_URL: string
    // متغیرهای env دیگه‌ت اینجا اضافه کن
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}