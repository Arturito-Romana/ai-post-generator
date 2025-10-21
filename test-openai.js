// Тест OpenAI API ключа
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: 'ВАШ_API_КЛЮЧ_СЮДА', // Замените на ваш ключ
});

async function testOpenAI() {
  try {
    console.log('🔍 Тестирую OpenAI API...');
    
    // Проверяем доступные модели
    const models = await openai.models.list();
    console.log('📋 Доступные модели:');
    
    const gpt4Models = models.data.filter(model => 
      model.id.includes('gpt-4') || model.id.includes('gpt-4o')
    );
    
    if (gpt4Models.length > 0) {
      console.log('✅ GPT-4 модели найдены:');
      gpt4Models.forEach(model => {
        console.log(`  - ${model.id}`);
      });
    } else {
      console.log('❌ GPT-4 модели НЕ найдены!');
    }
    
    // Тестируем простой запрос
    console.log('\n🧪 Тестирую простой запрос...');
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: "Привет! Это тест."
        }
      ],
      max_tokens: 10
    });
    
    console.log('✅ API работает! Ответ:', completion.choices[0]?.message?.content);
    
  } catch (error) {
    console.error('❌ Ошибка:', error.message);
    
    if (error.message.includes('insufficient_quota')) {
      console.log('💳 Проблема: Недостаточно средств на счете');
    } else if (error.message.includes('invalid_api_key')) {
      console.log('🔑 Проблема: Неверный API ключ');
    } else if (error.message.includes('model_not_found')) {
      console.log('🤖 Проблема: Модель gpt-4o-mini недоступна');
    }
  }
}

testOpenAI();
