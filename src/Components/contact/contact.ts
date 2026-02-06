import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormControl,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
   standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
    // Form Group
  contactForm!: FormGroup;

  // Signals للحالة
  submitSuccess = signal(false);
  submitError = signal(false);
  isSubmitting = signal(false);

  // خيارات الأقسام
  departmentOptions = [
    { value: 'general', label: 'استفسار عام' },
    { value: 'contracting', label: 'المقاولات العامة' },
    { value: 'steel', label: 'الهياكل الحديدية' },
    { value: 'renovation', label: 'الترميم وإعادة التأهيل' },
    { value: 'building-renovation-jeddah', label: 'التجديد / ترميم المباني (جدة)' },
    { value: 'subcontractor', label: 'مقاول بالباطن' },
    { value: 'visits-appointments', label: 'للزيارة والمواعيد والحضور' },
    { value: 'design', label: 'التصاميم الهندسية' },
    { value: 'project-management', label: 'إدارة المشاريع' },
    { value: 'maintenance', label: 'الصيانة والتشغيل' },
    { value: 'other', label: 'أخرى' }
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  // ========================================
  // تهيئة النموذج
  // ========================================
  private initializeForm(): void {
    this.contactForm = this.fb.group({
      fullName: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
        CustomValidators.noNumbers
      ]],
      phone: ['', [
        Validators.required,
        CustomValidators.saudiPhone
      ]],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      department: ['', Validators.required],
      message: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(1000),
        CustomValidators.noProfanity
      ]],
      agree: [false, Validators.requiredTrue]
    });
  }

  // ========================================
  // إرسال النموذج
  // ========================================
  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.markFormGroupTouched(this.contactForm);
      return;
    }

    this.isSubmitting.set(true);
    this.submitSuccess.set(false);
    this.submitError.set(false);

    const formData = this.contactForm.value;

    // إرسال البيانات
    this.submitToAPI(formData);
  }

  // ========================================
  // إرسال البيانات إلى API
  // ========================================
  private submitToAPI(data: any): void {
    // ============================================
    // طريقة 1: محاكاة نجاح (للتجربة)
    // ============================================
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      this.contactForm.reset();

      // إخفاء رسالة النجاح بعد 5 ثواني
      setTimeout(() => {
        this.submitSuccess.set(false);
      }, 5000);
    }, 2000);

    // ============================================
    // طريقة 2: إرسال فعلي إلى API (احذف المحاكاة أعلاه)
    // ============================================
    /*
    this.http.post('https://your-api.com/contact', data)
      .subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.submitSuccess.set(true);
          this.contactForm.reset();

          setTimeout(() => {
            this.submitSuccess.set(false);
          }, 5000);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.submitError.set(true);
          console.error('Error submitting form:', error);

          setTimeout(() => {
            this.submitError.set(false);
          }, 5000);
        }
      });
    */

    // ============================================
    // طريقة 3: إرسال عبر EmailJS (مجاني)
    // ============================================
    // أولاً: npm install @emailjs/browser
    /*
    import emailjs from '@emailjs/browser';

    emailjs.send(
      'YOUR_SERVICE_ID',    // من لوحة EmailJS
      'YOUR_TEMPLATE_ID',   // من لوحة EmailJS
      {
        from_name: data.fullName,
        from_email: data.email,
        phone: data.phone,
        department: data.department,
        message: data.message,
        to_name: 'فريق فور كوارتر'
      },
      'YOUR_PUBLIC_KEY'     // من لوحة EmailJS
    ).then(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      this.contactForm.reset();

      setTimeout(() => {
        this.submitSuccess.set(false);
      }, 5000);
    }).catch((error) => {
      this.isSubmitting.set(false);
      this.submitError.set(true);
      console.error('EmailJS Error:', error);

      setTimeout(() => {
        this.submitError.set(false);
      }, 5000);
    });
    */
  }

  // ========================================
  // تحديد جميع الحقول كـ touched
  // ========================================
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // ========================================
  // التحقق من صحة الحقل
  // ========================================
  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  // ========================================
  // الحصول على رسالة الخطأ
  // ========================================
  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);

    if (!field || !field.errors) {
      return '';
    }

    const errors = field.errors;

    switch (fieldName) {
      case 'fullName':
        if (errors['required']) return 'الاسم الكامل مطلوب';
        if (errors['minlength']) return 'الاسم يجب أن يكون 3 أحرف على الأقل';
        if (errors['maxlength']) return 'الاسم طويل جداً';
        if (errors['noNumbers']) return 'الاسم لا يجب أن يحتوي على أرقام';
        break;

      case 'phone':
        if (errors['required']) return 'رقم الهاتف مطلوب';
        if (errors['saudiPhone']) return 'رقم الهاتف غير صحيح (مثال: 0551234567)';
        break;

      case 'email':
        if (errors['required']) return 'البريد الإلكتروني مطلوب';
        if (errors['email']) return 'البريد الإلكتروني غير صحيح';
        break;

      case 'department':
        if (errors['required']) return 'يرجى اختيار القسم';
        break;

      case 'message':
        if (errors['required']) return 'الرسالة مطلوبة';
        if (errors['minlength']) return 'الرسالة قصيرة جداً (10 أحرف على الأقل)';
        if (errors['maxlength']) return 'الرسالة طويلة جداً';
        if (errors['profanity']) return 'الرسالة تحتوي على كلمات غير لائقة';
        break;

      case 'agree':
        if (errors['required']) return 'يجب الموافقة على الشروط';
        break;
    }

    return '';
  }

  // ========================================
  // إعادة تعيين النموذج
  // ========================================
  resetForm(): void {
    this.contactForm.reset();
    this.submitSuccess.set(false);
    this.submitError.set(false);
  }
}

// ========================================
// Custom Validators
// مدققات مخصصة للنموذج
// ========================================
export class CustomValidators {

  // ========================================
  // التحقق من رقم هاتف سعودي
  // ========================================
  static saudiPhone(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null; // إذا كان الحقل فارغاً، دع required يتعامل معه
    }

    // نمط رقم الهاتف السعودي
    // يبدأ بـ 05 أو 5
    // متبوعاً برقم من (0,1,3,4,5,6,7,8,9)
    // متبوعاً بـ 7 أرقام
    const phoneRegex = /^(05|5)(5|0|3|6|4|9|1|8|7)([0-9]{7})$/;

    const isValid = phoneRegex.test(control.value.toString().trim());

    return isValid ? null : { saudiPhone: true };
  }

  // ========================================
  // التحقق من عدم وجود أرقام في الاسم
  // ========================================
  static noNumbers(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const numberRegex = /[0-9]/;
    const hasNumbers = numberRegex.test(control.value);

    return hasNumbers ? { noNumbers: true } : null;
  }

  // ========================================
  // التحقق من عدم وجود كلمات غير لائقة
  // ========================================
  static noProfanity(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    // قائمة الكلمات المحظورة (أضف كلمات حسب الحاجة)
    const profanityList = [
      'كلمة1',
      'كلمة2',
      'كلمة3'
      // أضف المزيد من الكلمات المحظورة
    ];

    const valueToCheck = control.value.toLowerCase().trim();

    const hasProfanity = profanityList.some(word =>
      valueToCheck.includes(word.toLowerCase())
    );

    return hasProfanity ? { profanity: true } : null;
  }

  // ========================================
  // التحقق من عدم وجود روابط URL
  // ========================================
  static noUrls(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([^\s]+\.(com|net|org|io|me|sa))/gi;
    const hasUrl = urlRegex.test(control.value);

    return hasUrl ? { noUrls: true } : null;
  }

  // ========================================
  // التحقق من طول الكلمات (منع السبام)
  // ========================================
  static maxWordLength(maxLength: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const words = control.value.split(/\s+/);
      const hasLongWord = words.some((word: string) => word.length > maxLength);

      return hasLongWord ? { maxWordLength: { maxLength } } : null;
    };
  }

  // ========================================
  // التحقق من أحرف خاصة كثيرة (منع السبام)
  // ========================================
  static maxSpecialChars(maxCount: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const specialChars = control.value.match(/[!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?]/g);
      const count = specialChars ? specialChars.length : 0;

      return count > maxCount ? { maxSpecialChars: { maxCount, actual: count } } : null;
    };
  }

  // ========================================
  // التحقق من تكرار الأحرف (منع السبام)
  // ========================================
  static noRepeatedChars(maxRepeat: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }

      const regex = new RegExp(`(.)\\1{${maxRepeat},}`, 'g');
      const hasRepeated = regex.test(control.value);

      return hasRepeated ? { repeatedChars: { maxRepeat } } : null;
    };
  }
}
