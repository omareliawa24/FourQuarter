export interface BlogPost {
  id?: string; // معرف اختياري للمقال
  title: string; // عنوان المقال
  titleAr: string; // عنوان المقال باللغة العربية
  content: string; // محتوى المقال
  contentAr: string; // محتوى المقال باللغة العربية
  imageUrl: string; // رابط صورة المقال
  createdAt: Date | any;  // ✅ غيّر من Date إلى any
  updatedAt?: Date | any; // ✅ غيّر من Date إلى any
}
