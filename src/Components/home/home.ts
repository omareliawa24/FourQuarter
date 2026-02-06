import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

// نموذج البيانات للمشروع
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  location: string;
  category: string;
  badge: string;
  icon: string;
  tags: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit, AfterViewInit, OnDestroy {
 // مراجع للعناصر
  @ViewChild('statsSection', { static: false }) statsSection!: ElementRef;

  // بيانات الإحصائيات
  stats = [
    { value: 0, target: 200, label: 'مشروع منجز', suffix: '+' },
    { value: 0, target: 150, label: 'عميل راضٍ', suffix: '+' },
    { value: 0, target: 50, label: 'مهندس محترف', suffix: '+' }
  ];

  // المميزات
  features = [
    {
      icon: 'clock',
      title: 'التزام صارم بالجداول الزمنية',
      description: 'إدارة دقيقة للوقت وتسليم في المواعيد المحددة',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'shield',
      title: 'معايير الجودة والسلامة',
      description: 'تطبيق أحدث الأنظمة المهنية والمعايير الدولية',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: 'clipboard',
      title: 'إدارة هندسية متقدمة',
      description: 'متابعة دقيقة لجميع مراحل التنفيذ من البداية للنهاية',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  private intersectionObserver!: IntersectionObserver;
  private statsAnimated = false;

  constructor() {}

  ngOnInit(): void {
    // إعداد Intersection Observer للحركات عند التمرير
    this.setupIntersectionObserver();
    this.filteredProjects = this.projects;
  }

  ngAfterViewInit(): void {
    // بدء مراقبة قسم الإحصائيات
    if (this.statsSection) {
      this.intersectionObserver.observe(this.statsSection.nativeElement);
    }
  }

  ngOnDestroy(): void {
    // تنظيف المراقب عند تدمير المكون
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }

  // ========================================
  // إعداد Intersection Observer
  // ========================================
  private setupIntersectionObserver(): void {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3 // يبدأ الحركة عندما 30% من العنصر يظهر
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.statsAnimated) {
          this.animateStats();
          this.statsAnimated = true;
        }
      });
    }, options);
  }

  // ========================================
  // حركة عداد الأرقام
  // ========================================
  private animateStats(): void {
    this.stats.forEach((stat, index) => {
      this.animateValue(stat, 2000, index * 100); // 2 ثانية + تأخير تدريجي
    });
  }

  // دالة لعد الأرقام بشكل تدريجي
  private animateValue(
    stat: { value: number; target: number; label: string; suffix: string },
    duration: number,
    delay: number
  ): void {
    setTimeout(() => {
      const startTime = Date.now();
      const startValue = 0;
      const endValue = stat.target;

      const animate = () => {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // استخدام ease-out للحركة
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        stat.value = Math.floor(startValue + (endValue - startValue) * easeOutQuart);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          stat.value = endValue; // ضمان الوصول للقيمة النهائية
        }
      };

      animate();
    }, delay);
  }

  // ========================================
  // دوال مساعدة للأيقونات (SVG Paths)
  // ========================================
  getIconPath(iconName: string): string {
    const icons: { [key: string]: string } = {
      clock: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
      shield: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      clipboard: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
    };
    return icons[iconName] || icons['clock'];
  }

  // ========================================
  // Scroll to Section (انتقال سلس)
  // ========================================
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  // ========================================
  // Track by للأداء الأفضل
  // ========================================
  trackByIndex(index: number): number {
    return index;
  }

  // بيانات المشاريع
  projects: Project[] = [
    {
      id: 1,
      title: 'إنشاء المباني الرئيسية لقاعدة الملك سلمان بالرياض',
      description: 'تنفيذ أعمال إنشائية متكاملة وفق أعلى المعايير الهندسية ومتطلبات المشاريع السيادية',
      image: 'https://old.rcrc.gov.sa/wp-content/uploads/2020/03/fdfsdfsf.jpg',
      location: 'الرياض',
      category: 'مشروع سيادي',
      badge: 'مشروع سيادي',
      icon: 'building',
      tags: ['الرياض', 'مشروع سيادي', 'مباني حكومية']
    },
    {
      id: 2,
      title: 'أعمال الواجهات الخارجية – جزيرة سندالة بنيوم',
      description: 'تنفيذ الواجهات الخارجية بجودة عالية وبما يتوافق مع الطابع المعماري الحديث لمشاريع نيوم',
      image: 'https://arabutm.org/wp-content/uploads/2024/08/24-08-29_19-27-30-850x478-1-780x470.jpg.webp',
      location: 'نيوم',
      category: 'واجهات',
      badge: 'نيوم',
      icon: 'home',
      tags: ['نيوم', 'واجهات', 'مشاريع حديثة']
    },
    {
      id: 3,
      title: 'إنشاء عدد (60) فيلا سكنية – مشروع سدن، جدة',
      description: 'تنفيذ مشروع فلل سكنية متكامل شمل الأعمال الإنشائية وفق الجدول الزمني المعتمد',
      image: 'https://jed-s3.bluvalt.com/sakani-prod-media-assets/uploads/published_medium/file/689adefc1a6907fc25daf58f/high_006.JPG',
      location: 'جدة',
      category: 'سكني',
      badge: '60 فيلا',
      icon: 'users',
      tags: ['جدة', 'سكني', 'فلل']
    }
  ];

  // تصنيفات المشاريع للفلترة
  categories: string[] = ['الكل', 'مشروع سيادي', 'واجهات', 'سكني', 'تجاري'];

  // التصنيف المحدد حالياً
  selectedCategory: string = 'الكل';

  // المشاريع المفلترة
  filteredProjects: Project[] = [];

  // حالة التحميل
  isLoading: boolean = false;

  // ========================================
  // فلترة المشاريع حسب التصنيف
  // ========================================
  filterProjects(category: string): void {
    this.selectedCategory = category;
    this.isLoading = true;

    // محاكاة تأخير التحميل للتأثير البصري
    setTimeout(() => {
      if (category === 'الكل') {
        this.filteredProjects = this.projects;
      } else {
        this.filteredProjects = this.projects.filter(
          project => project.category === category
        );
      }
      this.isLoading = false;
    }, 300);
  }

  // ========================================
  // عرض تفاصيل المشروع
  // ========================================
  viewProjectDetails(projectId: number): void {
    console.log('عرض تفاصيل المشروع:', projectId);
    // يمكن التنقل إلى صفحة التفاصيل أو فتح Modal
    // this.router.navigate(['/projects', projectId]);
  }

  // ========================================
  // الحصول على أيقونة SVG
  // ========================================


  // ========================================
  // Track by للأداء
  // ========================================
  trackByProjectId(index: number, project: Project): number {
    return project.id;
  }

  // ========================================
  // التنقل لصفحة التواصل
  // ========================================
  navigateToContact(): void {
    // this.router.navigate(['/contact']);
    console.log('التنقل لصفحة التواصل');
  }

  // ========================================
  // إضافة حركة عند التمرير (اختياري)
  // ========================================
  onScroll(): void {
    // يمكن إضافة Infinite Scroll هنا
    // أو Lazy Loading للمشاريع
  }
}
