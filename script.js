document.addEventListener('DOMContentLoaded', () => {
    
    const btnQuality = document.getElementById('btn-quality');
    const dragDropSection = document.getElementById('drag-drop-quality');
    const checkButton = document.getElementById('check-btn');
    const resultMessage = document.getElementById('result-message');
    
    let draggedItem = null;

    // ----------------------------------------------------
    // 1. منطق عرض القسم التفاعلي عند الضغط على الزر الأخضر
    // ----------------------------------------------------
    btnQuality.addEventListener('click', () => {
        // إخفاء جميع الأقسام الأخرى وعرض هذا القسم (للتوسع لاحقاً)
        dragDropSection.style.display = 'block';
        window.scrollTo(0, dragDropSection.offsetTop); // التمرير إلى القسم التفاعلي
        resultMessage.textContent = ''; // مسح الرسالة السابقة
    });

    // ----------------------------------------------------
    // 2. منطق السحب والإفلات (HTML5 Drag and Drop API)
    // ----------------------------------------------------

    // أ) تحديد العنصر المسحوب
    document.querySelectorAll('.drag-item').forEach(item => {
        item.addEventListener('dragstart', (e) => {
            draggedItem = e.target;
            e.dataTransfer.setData('text/plain', e.target.id);
            setTimeout(() => {
                e.target.style.opacity = '0.5'; // جعل العنصر شبحياً أثناء السحب
            }, 0);
        });

        item.addEventListener('dragend', (e) => {
            e.target.style.opacity = '1';
        });
    });

    // ب) التعامل مع مناطق الإفلات
    document.querySelectorAll('.drop-zone').forEach(zone => {
        
        zone.addEventListener('dragover', (e) => {
            e.preventDefault(); // السماح بالإفلات
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', (e) => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');

            // منع إفلات أكثر من عنصر في نفس المنطقة
            if (zone.children.length > 1) { // 1 هو عنصر <p> الموجود مسبقاً
                return; 
            }

            // إزالة العنصر المسحوب من مكانه الأصلي وإضافته إلى منطقة الإفلات
            if (draggedItem) {
                zone.appendChild(draggedItem);
            }
        });
    });

    // ----------------------------------------------------
    // 3. منطق التحقق من الإجابة
    // ----------------------------------------------------
    checkButton.addEventListener('click', () => {
        let allCorrect = true;
        
        document.querySelectorAll('.drop-zone').forEach(zone => {
            const droppedItem = zone.querySelector('.drag-item');
            
            if (droppedItem) {
                const correctZoneId = droppedItem.getAttribute('data-correct-zone');
                const currentZoneId = zone.getAttribute('data-zone-id');
                
                if (correctZoneId !== currentZoneId) {
                    allCorrect = false;
                    zone.style.border = '3px solid var(--color-red)'; // إشارة للخطأ
                } else {
                    zone.style.border = '3px solid var(--color-green)'; // إشارة للنجاح
                }
            } else {
                // إذا كانت المنطقة فارغة تعتبر خطأ في إكمال التمرين
                allCorrect = false; 
                zone.style.border = '3px solid var(--color-red)';
            }
        });

        // عرض رسالة النتيجة النهائية
        if (allCorrect) {
            resultMessage.textContent = '🥳 أحسنت! الإجابات صحيحة وتوضح فهمك لمفاهيم الجودة.';
            resultMessage.style.color = 'var(--color-green)';
        } else {
            resultMessage.textContent = '😥 هناك بعض الأخطاء. راجع المصطلحات وحاول ترتيبها بشكل صحيح.';
            resultMessage.style.color = 'var(--color-red)';
        }
    });

});