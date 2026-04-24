#include <iostream>
#include <vector>
#include <numeric>
#include <algorithm>
#include <emscripten/bind.h>

using namespace emscripten;

// دالة لمعالجة البيانات وحساب المتوسط الحسابي بسرعة عالية
double calculateAverage(std::vector<double> data) {
    if (data.empty()) return 0.0;
    double sum = std::accumulate(data.begin(), data.end(), 0.0);
    return sum / data.size();
}

// دالة لإيجاد القيمة العظمى
double findMax(std::vector<double> data) {
    if (data.empty()) return 0.0;
    return *std::max_element(data.begin(), data.end());
}

// ربط الكود بـ WebAssembly ليتم استدعاؤه من JavaScript
EMSCRIPTEN_BINDINGS(my_module) {
    register_vector<double>("VectorDouble");
    function("calculateAverage", &calculateAverage);
    function("findMax", &findMax);
}