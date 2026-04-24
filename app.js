let wasmModule;

// 1. تهيئة المحرك وانتظار جاهزيته
createModule().then((Module) => {
    wasmModule = Module;
    console.log("WebAssembly المحرك جاهز!");
});

function processData() {
    const input = document.getElementById('userInput').value;
    const resultDiv = document.getElementById('result');

    if (!wasmModule) {
        resultDiv.innerHTML = "يرجى الانتظار، المحرك لا يزال قيد التحميل...";
        return;
    }

    if (input) {
        // 2. تحويل النص إلى مصفوفة أرقام
        const numbers = input.split(',').map(Number);
        
        // 3. تحويل المصفوفة لنوع VectorDouble اللي عرفتيه في C++
        const vectorData = new wasmModule.VectorDouble(); 
        numbers.forEach(num => vectorData.push_back(num));

        // 4. استدعاء الدوال الحقيقية الموجودة في كودك
        const avg = wasmModule.calculateAverage(vectorData); 
        const max = wasmModule.findMax(vectorData); 
        
        // 5. عرض النتائج
        resultDiv.innerHTML = `
            <div style="margin-top: 10px; color: #2c3e50;">
                <p>✅ <strong>المتوسط الحسابي:</strong> ${avg.toFixed(2)}</p>
                <p>🚀 <strong>أعلى قيمة:</strong> ${max}</p>
            </div>
        `;
        
        // 6. تنظيف الذاكرة
        vectorData.delete();
    } else {
        resultDiv.innerHTML = "الرجاء إدخال أرقام مفصولة بفاصلة.";
    }
}