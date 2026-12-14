'use client';

import { useState } from 'react';

const wordDatabase: Record<number, { word: string; trans: string; ru: string; ex: string }[]> = {
  1: [
    { word: 'Accurate', trans: '/ˈæk.jə.rət/', ru: 'Точный', ex: 'Accurate data.' },
    { word: 'Achieve', trans: '/əˈtʃiːv/', ru: 'Достигать', ex: 'Achieve goals.' },
    { word: 'Active', trans: '/ˈæk.tɪv/', ru: 'Активный', ex: 'Active user.' },
    { word: 'Actual', trans: '/ˈæk.tʃu.əl/', ru: 'Фактический', ex: 'Actual cost.' },
    { word: 'Adapt', trans: '/əˈdæpt/', ru: 'Адаптироваться', ex: 'Adapt to changes.' },
    { word: 'Admit', trans: '/ədˈmɪt/', ru: 'Признавать', ex: 'Admit a mistake.' },
    { word: 'Adopt', trans: '/əˈdɒpt/', ru: 'Принимать', ex: 'Adopt a plan.' },
    { word: 'Advance', trans: '/ədˈvɑːns/', ru: 'Продвигаться', ex: 'Advance quickly.' },
    { word: 'Affect', trans: '/əˈfekt/', ru: 'Влиять', ex: 'Affect the result.' },
    { word: 'Afford', trans: '/əˈfɔːd/', ru: 'Позволить себе', ex: 'Afford a car.' },
  ],
  2: [
    { word: 'Aim', trans: '/eɪm/', ru: 'Цель', ex: 'Main aim.' },
    { word: 'Allow', trans: '/əˈlaʊ/', ru: 'Позволять', ex: 'Allow access.' },
    { word: 'Amount', trans: '/əˈmaʊnt/', ru: 'Количество', ex: 'Large amount.' },
    { word: 'Analysis', trans: '/əˈnæl.ə.sɪs/', ru: 'Анализ', ex: 'Data analysis.' },
    { word: 'Answer', trans: '/ˈɑːn.sər/', ru: 'Ответ', ex: 'Right answer.' },
    { word: 'Appear', trans: '/əˈpɪər/', ru: 'Появляться', ex: 'Appear suddenly.' },
    { word: 'Apply', trans: '/əˈplaɪ/', ru: 'Применять', ex: 'Apply rules.' },
    { word: 'Approach', trans: '/əˈprəʊtʃ/', ru: 'Подход', ex: 'New approach.' },
    { word: 'Argue', trans: '/ˈɑː.ɡjuː/', ru: 'Спорить', ex: 'Argue loudly.' },
    { word: 'Arise', trans: '/əˈraɪz/', ru: 'Возникать', ex: 'Problems arise.' },
  ],
  3: [
    { word: 'Avoid', trans: '/əˈvɔɪd/', ru: 'Избегать', ex: 'Avoid danger.' },
    { word: 'Aware', trans: '/əˈweər/', ru: 'Осведомленный', ex: 'Be aware.' },
    { word: 'Balance', trans: '/ˈbæl.əns/', ru: 'Баланс', ex: 'Keep balance.' },
    { word: 'Base', trans: '/beɪs/', ru: 'Основа', ex: 'Solid base.' },
    { word: 'Basic', trans: '/ˈbeɪ.sɪk/', ru: 'Базовый', ex: 'Basic skills.' },
    { word: 'Bear', trans: '/beər/', ru: 'Терпеть', ex: 'Bear the pain.' },
    { word: 'Beat', trans: '/biːt/', ru: 'Побеждать', ex: 'Beat the enemy.' },
    { word: 'Become', trans: '/bɪˈkʌm/', ru: 'Становиться', ex: 'Become a pro.' },
    { word: 'Begin', trans: '/bɪˈɡɪn/', ru: 'Начинать', ex: 'Begin the test.' },
    { word: 'Believe', trans: '/bɪˈliːv/', ru: 'Верить', ex: 'Believe in me.' },
  ],
  4: [
    { word: 'Belong', trans: '/bɪˈlɒŋ/', ru: 'Принадлежать', ex: 'Belong to us.' },
    { word: 'Benefit', trans: '/ˈben.ɪ.fɪt/', ru: 'Выгода', ex: 'Mutual benefit.' },
    { word: 'Bind', trans: '/baɪnd/', ru: 'Связывать', ex: 'Bind the books.' },
    { word: 'Bite', trans: '/baɪt/', ru: 'Кусать', ex: 'Bite the apple.' },
    { word: 'Block', trans: '/blɒk/', ru: 'Блокировать', ex: 'Block the road.' },
    { word: 'Blow', trans: '/bləʊ/', ru: 'Дуть', ex: 'Blow the candle.' },
    { word: 'Board', trans: '/bɔːd/', ru: 'Доска', ex: 'On board.' },
    { word: 'Boil', trans: '/bɔɪl/', ru: 'Кипеть', ex: 'Boil the water.' },
    { word: 'Borrow', trans: '/ˈbɒr.əʊ/', ru: 'Одалживать', ex: 'Borrow money.' },
    { word: 'Bother', trans: '/ˈbɒð.ər/', ru: 'Беспокоить', ex: 'Don\'t bother me.' },
  ],
  5: [
    { word: 'Break', trans: '/breɪk/', ru: 'Ломать', ex: 'Break the rule.' },
    { word: 'Breathe', trans: '/briːð/', ru: 'Дышать', ex: 'Breathe deeply.' },
    { word: 'Bring', trans: '/brɪŋ/', ru: 'Приносить', ex: 'Bring the food.' },
    { word: 'Broadcast', trans: '/ˈbrɔːd.kɑːst/', ru: 'Трансляция', ex: 'Live broadcast.' },
    { word: 'Build', trans: '/bɪld/', ru: 'Строить', ex: 'Build a house.' },
    { word: 'Burn', trans: '/bɜːn/', ru: 'Гореть', ex: 'Burn the paper.' },
    { word: 'Burst', trans: '/bɜːst/', ru: 'Взрываться', ex: 'Burst the balloon.' },
    { word: 'Bury', trans: '/ˈber.i/', ru: 'Хоронить', ex: 'Bury the treasure.' },
    { word: 'Calculate', trans: '/ˈkæl.kjə.leɪt/', ru: 'Вычислять', ex: 'Calculate the sum.' },
    { word: 'Call', trans: '/kɔːl/', ru: 'Звонить', ex: 'Call me later.' },
  ],
  6: [
    { word: 'Cancel', trans: '/ˈkæn.səl/', ru: 'Отменять', ex: 'Cancel the order.' },
    { word: 'Care', trans: '/keər/', ru: 'Заботиться', ex: 'Care about you.' },
    { word: 'Carry', trans: '/ˈkær.i/', ru: 'Нести', ex: 'Carry the bag.' },
    { word: 'Catch', trans: '/kætʃ/', ru: 'Ловить', ex: 'Catch the ball.' },
    { word: 'Cause', trans: '/kɔːz/', ru: 'Причина', ex: 'Main cause.' },
    { word: 'Celebrate', trans: '/ˈsel.ɪ.breɪt/', ru: 'Праздновать', ex: 'Celebrate victory.' },
    { word: 'Challenge', trans: '/ˈtʃæl.ɪndʒ/', ru: 'Вызов', ex: 'Big challenge.' },
    { word: 'Change', trans: '/tʃeɪndʒ/', ru: 'Менять', ex: 'Change the world.' },
    { word: 'Charge', trans: '/tʃɑːdʒ/', ru: 'Плата', ex: 'Free of charge.' },
    { word: 'Check', trans: '/tʃek/', ru: 'Проверять', ex: 'Check the list.' },
  ],
  7: [
    { word: 'Choose', trans: '/tʃuːz/', ru: 'Выбирать', ex: 'Choose wisely.' },
    { word: 'Claim', trans: '/kleɪm/', ru: 'Утверждать', ex: 'Claim the prize.' },
    { word: 'Clean', trans: '/kliːn/', ru: 'Чистый', ex: 'Clean room.' },
    { word: 'Clear', trans: '/klɪər/', ru: 'Ясный', ex: 'Clear sky.' },
    { word: 'Climb', trans: '/klaɪm/', ru: 'Взбираться', ex: 'Climb the tree.' },
    { word: 'Close', trans: '/kləʊz/', ru: 'Закрывать', ex: 'Close the door.' },
    { word: 'Collect', trans: '/kəˈlekt/', ru: 'Собирать', ex: 'Collect stamps.' },
    { word: 'Combine', trans: '/kəmˈbaɪn/', ru: 'Объединять', ex: 'Combine efforts.' },
    { word: 'Come', trans: '/kʌm/', ru: 'Приходить', ex: 'Come here.' },
    { word: 'Command', trans: '/kəˈmɑːnd/', ru: 'Команда', ex: 'Follow command.' },
  ],
  8: [
    { word: 'Comment', trans: '/ˈkɒm.ent/', ru: 'Комментарий', ex: 'Leave a comment.' },
    { word: 'Commit', trans: '/kəˈmɪt/', ru: 'Совершать', ex: 'Commit a crime.' },
    { word: 'Compare', trans: '/kəmˈpeər/', ru: 'Сравнивать', ex: 'Compare prices.' },
    { word: 'Compete', trans: '/kəmˈpiːt/', ru: 'Соревноваться', ex: 'Compete fairly.' },
    { word: 'Complain', trans: '/kəmˈpleɪn/', ru: 'Жаловаться', ex: 'Complain often.' },
    { word: 'Complete', trans: '/kəmˈpliːt/', ru: 'Завершать', ex: 'Complete the task.' },
    { word: 'Concern', trans: '/kənˈsɜːn/', ru: 'Беспокойство', ex: 'Deep concern.' },
    { word: 'Confirm', trans: '/kənˈfɜːm/', ru: 'Подтверждать', ex: 'Confirm the date.' },
    { word: 'Connect', trans: '/kəˈnekt/', ru: 'Соединять', ex: 'Connect the wires.' },
    { word: 'Consider', trans: '/kənˈsɪd.ər/', ru: 'Рассматривать', ex: 'Consider the offer.' },
  ],
  9: [
    { word: 'Consist', trans: '/kənˈsɪst/', ru: 'Состоять', ex: 'Consist of parts.' },
    { word: 'Contain', trans: '/kənˈteɪn/', ru: 'Содержать', ex: 'Contain sugar.' },
    { word: 'Continue', trans: '/kənˈtɪn.juː/', ru: 'Продолжать', ex: 'Continue working.' },
    { word: 'Control', trans: '/kənˈtrəʊl/', ru: 'Контролировать', ex: 'Control emotions.' },
    { word: 'Convert', trans: '/kənˈvɜːt/', ru: 'Превращать', ex: 'Convert energy.' },
    { word: 'Convince', trans: '/kənˈvɪns/', ru: 'Убеждать', ex: 'Convince the boss.' },
    { word: 'Cook', trans: '/kʊk/', ru: 'Готовить', ex: 'Cook dinner.' },
    { word: 'Cool', trans: '/kuːl/', ru: 'Прохладный', ex: 'Cool weather.' },
    { word: 'Copy', trans: '/ˈkɒp.i/', ru: 'Копировать', ex: 'Copy the file.' },
    { word: 'Correct', trans: '/kəˈrekt/', ru: 'Правильный', ex: 'Correct answer.' },
  ],
  10: [
    { word: 'Cost', trans: '/kɒst/', ru: 'Стоить', ex: 'Cost too much.' },
    { word: 'Count', trans: '/kaʊnt/', ru: 'Считать', ex: 'Count the money.' },
    { word: 'Cover', trans: '/ˈkʌv.ər/', ru: 'Покрывать', ex: 'Cover the table.' },
    { word: 'Crash', trans: '/kræʃ/', ru: 'Авария', ex: 'Car crash.' },
    { word: 'Create', trans: '/kriˈeɪt/', ru: 'Создавать', ex: 'Create a website.' },
    { word: 'Cross', trans: '/krɒs/', ru: 'Пересекать', ex: 'Cross the street.' },
    { word: 'Cry', trans: '/kraɪ/', ru: 'Плакать', ex: 'Don\'t cry.' },
    { word: 'Cut', trans: '/kʌt/', ru: 'Резать', ex: 'Cut the paper.' },
    { word: 'Damage', trans: '/ˈdæm.ɪdʒ/', ru: 'Ущерб', ex: 'Cause damage.' },
    { word: 'Dance', trans: '/dɑːns/', ru: 'Танцевать', ex: 'Dance all night.' },
  ],
  11: [
    { word: 'Deal', trans: '/diːl/', ru: 'Сделка', ex: 'Make a deal.' },
    { word: 'Decide', trans: '/dɪˈsaɪd/', ru: 'Решать', ex: 'Decide now.' },
    { word: 'Declare', trans: '/dɪˈkleər/', ru: 'Объявлять', ex: 'Declare war.' },
    { word: 'Decline', trans: '/dɪˈklaɪn/', ru: 'Снижаться', ex: 'Sales decline.' },
    { word: 'Decrease', trans: '/dɪˈkriːs/', ru: 'Уменьшать', ex: 'Decrease cost.' },
    { word: 'Deep', trans: '/diːp/', ru: 'Глубокий', ex: 'Deep water.' },
    { word: 'Defeat', trans: '/dɪˈfiːt/', ru: 'Побеждать', ex: 'Defeat the enemy.' },
    { word: 'Defend', trans: '/dɪˈfend/', ru: 'Защищать', ex: 'Defend the city.' },
    { word: 'Define', trans: '/dɪˈfaɪn/', ru: 'Определять', ex: 'Define the goal.' },
    { word: 'Delay', trans: '/dɪˈleɪ/', ru: 'Задерживать', ex: 'Delay the flight.' },
  ],
  12: [
    { word: 'Deliver', trans: '/dɪˈlɪv.ər/', ru: 'Доставлять', ex: 'Deliver the box.' },
    { word: 'Demand', trans: '/dɪˈmɑːnd/', ru: 'Требовать', ex: 'High demand.' },
    { word: 'Deny', trans: '/dɪˈnaɪ/', ru: 'Отрицать', ex: 'Deny everything.' },
    { word: 'Depend', trans: '/dɪˈpend/', ru: 'Зависеть', ex: 'Depend on you.' },
    { word: 'Describe', trans: '/dɪˈskraɪb/', ru: 'Описать', ex: 'Describe the scene.' },
    { word: 'Desert', trans: '/ˈdez.ət/', ru: 'Пустыня', ex: 'Sahara desert.' },
    { word: 'Design', trans: '/dɪˈzaɪn/', ru: 'Дизайн', ex: 'Good design.' },
    { word: 'Desire', trans: '/dɪˈzaɪər/', ru: 'Желание', ex: 'Strong desire.' },
    { word: 'Destroy', trans: '/dɪˈstrɔɪ/', ru: 'Разрушать', ex: 'Destroy the city.' },
    { word: 'Detail', trans: '/ˈdiː.teɪl/', ru: 'Деталь', ex: 'Every detail.' },
  ],
  13: [
    { word: 'Detect', trans: '/dɪˈtekt/', ru: 'Обнаруживать', ex: 'Detect a signal.' },
    { word: 'Determine', trans: '/dɪˈtɜː.mɪn/', ru: 'Определять', ex: 'Determine the cause.' },
    { word: 'Develop', trans: '/dɪˈvel.əp/', ru: 'Развивать', ex: 'Develop an app.' },
    { word: 'Die', trans: '/daɪ/', ru: 'Умирать', ex: 'Die young.' },
    { word: 'Differ', trans: '/ˈdɪf.ər/', ru: 'Отличаться', ex: 'Opinions differ.' },
    { word: 'Dig', trans: '/dɪɡ/', ru: 'Копать', ex: 'Dig a hole.' },
    { word: 'Direct', trans: '/daɪˈrekt/', ru: 'Прямой', ex: 'Direct flight.' },
    { word: 'Discover', trans: '/dɪˈskʌv.ər/', ru: 'Обнаружить', ex: 'Discover a secret.' },
    { word: 'Discuss', trans: '/dɪˈskʌs/', ru: 'Обсуждать', ex: 'Discuss the plan.' },
    { word: 'Divide', trans: '/dɪˈvaɪd/', ru: 'Делить', ex: 'Divide the work.' },
  ],
  14: [
    { word: 'Doubt', trans: '/daʊt/', ru: 'Сомневаться', ex: 'Doubt the truth.' },
    { word: 'Drag', trans: '/dræɡ/', ru: 'Тащить', ex: 'Drag the box.' },
    { word: 'Draw', trans: '/drɔː/', ru: 'Рисовать', ex: 'Draw a picture.' },
    { word: 'Dream', trans: '/driːm/', ru: 'Мечтать', ex: 'Dream big.' },
    { word: 'Dress', trans: '/dres/', ru: 'Одеваться', ex: 'Dress warmly.' },
    { word: 'Drink', trans: '/drɪŋk/', ru: 'Пить', ex: 'Drink water.' },
    { word: 'Drive', trans: '/draɪv/', ru: 'Водить', ex: 'Drive a car.' },
    { word: 'Drop', trans: '/drɒp/', ru: 'Бросать', ex: 'Drop the ball.' },
    { word: 'Dry', trans: '/draɪ/', ru: 'Сухой', ex: 'Dry clothes.' },
    { word: 'Earn', trans: '/ɜːn/', ru: 'Зарабатывать', ex: 'Earn money.' },
  ],
  15: [
    { word: 'Eat', trans: '/iːt/', ru: 'Есть', ex: 'Eat lunch.' },
    { word: 'Educate', trans: '/ˈedʒ.ʊ.keɪt/', ru: 'Обучать', ex: 'Educate children.' },
    { word: 'Effect', trans: '/ɪˈfekt/', ru: 'Эффект', ex: 'Good effect.' },
    { word: 'Elect', trans: '/ɪˈlekt/', ru: 'Избирать', ex: 'Elect a president.' },
    { word: 'Employ', trans: '/ɪmˈplɔɪ/', ru: 'Нанимать', ex: 'Employ workers.' },
    { word: 'Empty', trans: '/ˈemp.ti/', ru: 'Пустой', ex: 'Empty room.' },
    { word: 'Enable', trans: '/ɪˈneɪ.bəl/', ru: 'Включать', ex: 'Enable the feature.' },
    { word: 'Encourage', trans: '/ɪnˈkʌr.ɪdʒ/', ru: 'Поощрять', ex: 'Encourage growth.' },
    { word: 'End', trans: '/end/', ru: 'Конец', ex: 'The end.' },
    { word: 'Enjoy', trans: '/ɪnˈdʒɔɪ/', ru: 'Наслаждаться', ex: 'Enjoy the trip.' },
  ],
  16: [
    { word: 'Enter', trans: '/ˈen.tər/', ru: 'Входить', ex: 'Enter the room.' },
    { word: 'Establish', trans: '/ɪˈstæb.lɪʃ/', ru: 'Учреждать', ex: 'Establish a rule.' },
    { word: 'Estimate', trans: '/ˈes.tɪ.meɪt/', ru: 'Оценивать', ex: 'Estimate the cost.' },
    { word: 'Even', trans: '/ˈiː.vən/', ru: 'Даже', ex: 'Even better.' },
    { word: 'Examine', trans: '/ɪɡˈzæm.ɪn/', ru: 'Изучать', ex: 'Examine the data.' },
    { word: 'Exchange', trans: '/ɪksˈtʃeɪndʒ/', ru: 'Обменивать', ex: 'Exchange money.' },
    { word: 'Excite', trans: '/ɪkˈsaɪt/', ru: 'Возбуждать', ex: 'Excite the crowd.' },
    { word: 'Excuse', trans: '/ɪkˈskjuːz/', ru: 'Извинять', ex: 'Excuse me.' },
    { word: 'Exist', trans: '/ɪɡˈzɪst/', ru: 'Существовать', ex: 'It exists.' },
    { word: 'Expand', trans: '/ɪkˈspænd/', ru: 'Расширять', ex: 'Expand the business.' },
  ],
  17: [
    { word: 'Expect', trans: '/ɪkˈspekt/', ru: 'Ожидать', ex: 'Expect rain.' },
    { word: 'Experience', trans: '/ɪkˈspɪə.ri.əns/', ru: 'Опыт', ex: 'Work experience.' },
    { word: 'Explain', trans: '/ɪkˈspleɪn/', ru: 'Объяснять', ex: 'Explain the rules.' },
    { word: 'Explore', trans: '/ɪkˈsplɔːr/', ru: 'Исследовать', ex: 'Explore the world.' },
    { word: 'Express', trans: '/ɪkˈspres/', ru: 'Выражать', ex: 'Express feelings.' },
    { word: 'Extend', trans: '/ɪkˈstend/', ru: 'Продлевать', ex: 'Extend the deadline.' },
    { word: 'Face', trans: '/feɪs/', ru: 'Лицо', ex: 'Beautiful face.' },
    { word: 'Fail', trans: '/feɪl/', ru: 'Терпеть неудачу', ex: 'Fail the test.' },
    { word: 'Fall', trans: '/fɔːl/', ru: 'Падать', ex: 'Fall down.' },
    { word: 'Fear', trans: '/fɪər/', ru: 'Страх', ex: 'No fear.' },
  ],
  18: [
    { word: 'Feed', trans: '/fiːd/', ru: 'Кормить', ex: 'Feed the dog.' },
    { word: 'Feel', trans: '/fiːl/', ru: 'Чувствовать', ex: 'Feel good.' },
    { word: 'Fight', trans: '/faɪt/', ru: 'Бороться', ex: 'Fight for rights.' },
    { word: 'Fill', trans: '/fɪl/', ru: 'Заполнять', ex: 'Fill the glass.' },
    { word: 'Find', trans: '/faɪnd/', ru: 'Находить', ex: 'Find a job.' },
    { word: 'Finish', trans: '/ˈfɪn.ɪʃ/', ru: 'Заканчивать', ex: 'Finish the task.' },
    { word: 'Fire', trans: '/faɪər/', ru: 'Огонь', ex: 'Make a fire.' },
    { word: 'Fit', trans: '/fɪt/', ru: 'Подходить', ex: 'Fit perfectly.' },
    { word: 'Fix', trans: '/fɪks/', ru: 'Исправлять', ex: 'Fix the bug.' },
    { word: 'Flee', trans: '/fliː/', ru: 'Убегать', ex: 'Flee the scene.' },
  ],
  19: [
    { word: 'Float', trans: '/fləʊt/', ru: 'Плавать', ex: 'Float on water.' },
    { word: 'Flow', trans: '/fləʊ/', ru: 'Течь', ex: 'River flows.' },
    { word: 'Fly', trans: '/flaɪ/', ru: 'Летать', ex: 'Fly a plane.' },
    { word: 'Focus', trans: '/ˈfəʊ.kəs/', ru: 'Фокус', ex: 'Focus on work.' },
    { word: 'Fold', trans: '/fəʊld/', ru: 'Складывать', ex: 'Fold the paper.' },
    { word: 'Follow', trans: '/ˈfɒl.əʊ/', ru: 'Следовать', ex: 'Follow me.' },
    { word: 'Forbid', trans: '/fəˈbɪd/', ru: 'Запрещать', ex: 'Forbid entry.' },
    { word: 'Force', trans: '/fɔːs/', ru: 'Сила', ex: 'Strong force.' },
    { word: 'Forget', trans: '/fəˈɡet/', ru: 'Забывать', ex: 'Forget the past.' },
    { word: 'Forgive', trans: '/fəˈɡɪv/', ru: 'Прощать', ex: 'Forgive mistakes.' },
  ],
  20: [
    { word: 'Form', trans: '/fɔːm/', ru: 'Форма', ex: 'Fill the form.' },
    { word: 'Found', trans: '/faʊnd/', ru: 'Основывать', ex: 'Found a company.' },
    { word: 'Free', trans: '/friː/', ru: 'Свободный', ex: 'Free time.' },
    { word: 'Freeze', trans: '/friːz/', ru: 'Замерзать', ex: 'Freeze water.' },
    { word: 'Get', trans: '/ɡet/', ru: 'Получать', ex: 'Get a prize.' },
    { word: 'Give', trans: '/ɡɪv/', ru: 'Давать', ex: 'Give a gift.' },
    { word: 'Go', trans: '/ɡəʊ/', ru: 'Идти', ex: 'Go home.' },
    { word: 'Grab', trans: '/ɡræb/', ru: 'Хватать', ex: 'Grab the chance.' },
    { word: 'Grow', trans: '/ɡrəʊ/', ru: 'Расти', ex: 'Grow fast.' },
    { word: 'Guarantee', trans: '/ˌɡær.ənˈtiː/', ru: 'Гарантировать', ex: 'Guarantee quality.' },
  ],
  21: [
    { word: 'Guess', trans: '/ɡes/', ru: 'Угадывать', ex: 'Guess the word.' },
    { word: 'Guide', trans: '/ɡaɪd/', ru: 'Гид', ex: 'Tour guide.' },
    { word: 'Happen', trans: '/ˈhæp.ən/', ru: 'Случаться', ex: 'What happened?' },
    { word: 'Harm', trans: '/hɑːm/', ru: 'Вред', ex: 'Do no harm.' },
    { word: 'Hate', trans: '/heɪt/', ru: 'Ненавидеть', ex: 'Hate lies.' },
    { word: 'Have', trans: '/hæv/', ru: 'Иметь', ex: 'Have a car.' },
    { word: 'Hear', trans: '/hɪər/', ru: 'Слышать', ex: 'Hear the music.' },
    { word: 'Hide', trans: '/haɪd/', ru: 'Прятать', ex: 'Hide the key.' },
    { word: 'Hit', trans: '/hɪt/', ru: 'Ударять', ex: 'Hit the ball.' },
    { word: 'Hold', trans: '/həʊld/', ru: 'Держать', ex: 'Hold my hand.' },
  ],
  22: [
    { word: 'Hope', trans: '/həʊp/', ru: 'Надеяться', ex: 'Hope for best.' },
    { word: 'Hunt', trans: '/hʌnt/', ru: 'Охотиться', ex: 'Hunt for food.' },
    { word: 'Hurry', trans: '/ˈhʌr.i/', ru: 'Спешить', ex: 'Hurry up.' },
    { word: 'Hurt', trans: '/hɜːt/', ru: 'Болеть', ex: 'It hurts.' },
    { word: 'Identify', trans: '/aɪˈden.tɪ.faɪ/', ru: 'Определять', ex: 'Identify the problem.' },
    { word: 'Ignore', trans: '/ɪɡˈnɔːr/', ru: 'Игнорировать', ex: 'Ignore the noise.' },
    { word: 'Imagine', trans: '/ɪˈmædʒ.ɪn/', ru: 'Представлять', ex: 'Imagine a world.' },
    { word: 'Imply', trans: '/ɪmˈplaɪ/', ru: 'Подразумевать', ex: 'Imply meaning.' },
    { word: 'Import', trans: '/ɪmˈpɔːt/', ru: 'Импорт', ex: 'Import goods.' },
    { word: 'Improve', trans: '/ɪmˈpruːv/', ru: 'Улучшать', ex: 'Improve skills.' },
  ],
  23: [
    { word: 'Include', trans: '/ɪnˈkluːd/', ru: 'Включать', ex: 'Include me.' },
    { word: 'Increase', trans: '/ɪnˈkriːs/', ru: 'Увеличивать', ex: 'Increase sales.' },
    { word: 'Indicate', trans: '/ˈɪn.dɪ.keɪt/', ru: 'Указывать', ex: 'Indicate the way.' },
    { word: 'Influence', trans: '/ˈɪn.flu.əns/', ru: 'Влиять', ex: 'Good influence.' },
    { word: 'Inform', trans: '/ɪnˈfɔːm/', ru: 'Информировать', ex: 'Inform the team.' },
    { word: 'Inherit', trans: '/ɪnˈher.ɪt/', ru: 'Наследовать', ex: 'Inherit a house.' },
    { word: 'Initiate', trans: '/ɪˈnɪʃ.i.eɪt/', ru: 'Инициировать', ex: 'Initiate a project.' },
    { word: 'Injure', trans: '/ˈɪn.dʒər/', ru: 'Ранить', ex: 'Injure a leg.' },
    { word: 'Insist', trans: '/ɪnˈsɪst/', ru: 'Настаивать', ex: 'Insist on it.' },
    { word: 'Inspire', trans: '/ɪnˈspaɪər/', ru: 'Вдохновлять', ex: 'Inspire people.' },
  ],
  24: [
    { word: 'Install', trans: '/ɪnˈstɔːl/', ru: 'Устанавливать', ex: 'Install the app.' },
    { word: 'Intend', trans: '/ɪnˈtend/', ru: 'Намереваться', ex: 'Intend to go.' },
    { word: 'Interpret', trans: '/ɪnˈtɜː.prɪt/', ru: 'Толковать', ex: 'Interpret the law.' },
    { word: 'Introduce', trans: '/ˌɪn.trəˈdjuːs/', ru: 'Представлять', ex: 'Introduce a friend.' },
    { word: 'Invade', trans: '/ɪnˈveɪd/', ru: 'Вторгаться', ex: 'Invade privacy.' },
    { word: 'Invent', trans: '/ɪnˈvent/', ru: 'Изобретать', ex: 'Invent a device.' },
    { word: 'Invest', trans: '/ɪnˈvest/', ru: 'Инвестировать', ex: 'Invest money.' },
    { word: 'Investigate', trans: '/ɪnˈves.tɪ.ɡeɪt/', ru: 'Расследовать', ex: 'Investigate a crime.' },
    { word: 'Invite', trans: '/ɪnˈvaɪt/', ru: 'Приглашать', ex: 'Invite friends.' },
    { word: 'Involve', trans: '/ɪnˈvɒlv/', ru: 'Вовлекать', ex: 'Involve the team.' },
  ],
  25: [
    { word: 'Join', trans: '/dʒɔɪn/', ru: 'Присоединяться', ex: 'Join the club.' },
    { word: 'Judge', trans: '/dʒʌdʒ/', ru: 'Судья', ex: 'Don\'t judge.' },
    { word: 'Jump', trans: '/dʒʌmp/', ru: 'Прыгать', ex: 'Jump high.' },
    { word: 'Keep', trans: '/kiːp/', ru: 'Хранить', ex: 'Keep the secret.' },
    { word: 'Kick', trans: '/kɪk/', ru: 'Пинать', ex: 'Kick the ball.' },
    { word: 'Kill', trans: '/kɪl/', ru: 'Убивать', ex: 'Kill time.' },
    { word: 'Know', trans: '/nəʊ/', ru: 'Знать', ex: 'Know the truth.' },
    { word: 'Lack', trans: '/læk/', ru: 'Нехватка', ex: 'Lack of money.' },
    { word: 'Land', trans: '/lænd/', ru: 'Земля', ex: 'Native land.' },
    { word: 'Last', trans: '/lɑːst/', ru: 'Длиться', ex: 'Last forever.' },
  ],
  26: [
    { word: 'Laugh', trans: '/lɑːf/', ru: 'Смеяться', ex: 'Laugh out loud.' },
    { word: 'Launch', trans: '/lɔːntʃ/', ru: 'Запускать', ex: 'Launch a rocket.' },
    { word: 'Lead', trans: '/liːd/', ru: 'Вести', ex: 'Lead the way.' },
    { word: 'Learn', trans: '/lɜːn/', ru: 'Учить', ex: 'Learn English.' },
    { word: 'Leave', trans: '/liːv/', ru: 'Уходить', ex: 'Leave now.' },
    { word: 'Lend', trans: '/lend/', ru: 'Одалживать', ex: 'Lend a pen.' },
    { word: 'Let', trans: '/let/', ru: 'Позволять', ex: 'Let it go.' },
    { word: 'Lie', trans: '/laɪ/', ru: 'Лгать', ex: 'Don\'t lie.' },
    { word: 'Lift', trans: '/lɪft/', ru: 'Поднимать', ex: 'Lift the box.' },
    { word: 'Light', trans: '/laɪt/', ru: 'Свет', ex: 'Turn on light.' },
  ],
  27: [
    { word: 'Like', trans: '/laɪk/', ru: 'Нравиться', ex: 'I like it.' },
    { word: 'Limit', trans: '/ˈlɪm.ɪt/', ru: 'Ограничивать', ex: 'Limit time.' },
    { word: 'Listen', trans: '/ˈlɪs.ən/', ru: 'Слушать', ex: 'Listen to me.' },
    { word: 'Live', trans: '/lɪv/', ru: 'Жить', ex: 'Live in peace.' },
    { word: 'Look', trans: '/lʊk/', ru: 'Смотреть', ex: 'Look at me.' },
    { word: 'Lose', trans: '/luːz/', ru: 'Терять', ex: 'Lose weight.' },
    { word: 'Love', trans: '/lʌv/', ru: 'Любить', ex: 'Love family.' },
    { word: 'Make', trans: '/meɪk/', ru: 'Делать', ex: 'Make a choice.' },
    { word: 'Manage', trans: '/ˈmæn.ɪdʒ/', ru: 'Управлять', ex: 'Manage a team.' },
    { word: 'Mark', trans: '/mɑːk/', ru: 'Отмечать', ex: 'Mark the date.' },
  ],
  28: [
    { word: 'Match', trans: '/mætʃ/', ru: 'Совпадать', ex: 'Match the colors.' },
    { word: 'Matter', trans: '/ˈmæt.ər/', ru: 'Иметь значение', ex: 'It matters.' },
    { word: 'Mean', trans: '/miːn/', ru: 'Значить', ex: 'What does it mean?' },
    { word: 'Measure', trans: '/ˈmeʒ.ər/', ru: 'Измерять', ex: 'Measure length.' },
    { word: 'Meet', trans: '/miːt/', ru: 'Встречать', ex: 'Meet a friend.' },
    { word: 'Melt', trans: '/melt/', ru: 'Таять', ex: 'Melt the ice.' },
    { word: 'Mention', trans: '/ˈmen.ʃən/', ru: 'Упоминать', ex: 'Mention the name.' },
    { word: 'Mind', trans: '/maɪnd/', ru: 'Разум', ex: 'Peace of mind.' },
    { word: 'Miss', trans: '/mɪs/', ru: 'Скучать', ex: 'Miss you.' },
    { word: 'Mix', trans: '/mɪks/', ru: 'Смешивать', ex: 'Mix the colors.' },
  ],
  29: [
    { word: 'Move', trans: '/muːv/', ru: 'Двигаться', ex: 'Move forward.' },
    { word: 'Must', trans: '/mʌst/', ru: 'Должен', ex: 'You must go.' },
    { word: 'Name', trans: '/neɪm/', ru: 'Имя', ex: 'What is your name?' },
    { word: 'Need', trans: '/niːd/', ru: 'Нуждаться', ex: 'I need help.' },
    { word: 'Notice', trans: '/ˈnəʊ.tɪs/', ru: 'Замечать', ex: 'Notice the change.' },
    { word: 'Obtain', trans: '/əbˈteɪn/', ru: 'Получать', ex: 'Obtain a visa.' },
    { word: 'Occur', trans: '/əˈkɜːr/', ru: 'Происходить', ex: 'Accidents occur.' },
    { word: 'Offer', trans: '/ˈɒf.ər/', ru: 'Предлагать', ex: 'Offer help.' },
    { word: 'Open', trans: '/ˈəʊ.pən/', ru: 'Открывать', ex: 'Open the window.' },
    { word: 'Operate', trans: '/ˈɒp.ər.eɪt/', ru: 'Работать', ex: 'Operate a machine.' },
  ],
  30: [
    { word: 'Oppose', trans: '/əˈpəʊz/', ru: 'Противиться', ex: 'Oppose the plan.' },
    { word: 'Order', trans: '/ˈɔː.dər/', ru: 'Заказывать', ex: 'Order food.' },
    { word: 'Organize', trans: '/ˈɔː.ɡən.aɪz/', ru: 'Организовывать', ex: 'Organize an event.' },
    { word: 'Owe', trans: '/əʊ/', ru: 'Быть должным', ex: 'Owe money.' },
    { word: 'Own', trans: '/əʊn/', ru: 'Владеть', ex: 'Own a house.' },
    { word: 'Paint', trans: '/peɪnt/', ru: 'Красить', ex: 'Paint the wall.' },
    { word: 'Part', trans: '/pɑːt/', ru: 'Часть', ex: 'A big part.' },
    { word: 'Pay', trans: '/peɪ/', ru: 'Платить', ex: 'Pay the bill.' },
    { word: 'Perform', trans: '/pəˈfɔːm/', ru: 'Выполнять', ex: 'Perform a task.' },
    { word: 'Place', trans: '/pleɪs/', ru: 'Место', ex: 'A quiet place.' },
  ]
};

export default function Home() {
  const currentDay = new Date().getDate();
  const displayDay = currentDay > 30 ? 1 : currentDay;
  const todayWords = wordDatabase[displayDay] || wordDatabase[1];

  // Состояние: начат ли урок
  const [isStarted, setIsStarted] = useState(false);

  return (
    <Page back={false}>
      <div className="flex flex-col gap-8 pb-10 px-4">
        
        {/* ===== ГЛАВНЫЙ ЭКРАН (HERO) ===== */}
        <section className="flex flex-col items-center text-center gap-4 pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
            <span>🇬🇧</span> Твой ежедневный английский
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Учи 10 слов <br />
            <span className="text-blue-600">каждый день</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">
            Топ-1000 английских слов. Сегодня {displayDay}-й день твоего обучения.
          </p>
          
          {/* Кнопка теперь работает */}
          <button 
            onClick={() => setIsStarted(true)}
            className={`mt-2 w-full max-w-xs font-semibold py-3 px-6 rounded-xl transition-all shadow-lg active:scale-95 ${
              isStarted 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isStarted ? 'Урок начат! (Скролльте вниз)' : 'Начать сегодняшний урок'}
          </button>
        </section>

        {/* ===== СЛОВА ДНЯ (Появляются после нажатия) ===== */}
        {isStarted ? (
          <section className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Слова на {displayDay} число</h2>
              <span className="text-xs text-gray-400">10 / 10</span>
            </div>
            
            <div className="grid gap-3">
              {todayWords.map((item, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{item.word}</h3>
                    <span className="text-xs font-mono text-gray-400">{item.trans}</span>
                  </div>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">{item.ru}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">"{item.ex}"</p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          /* Заглушка до нажатия на кнопку */
          <div className="text-center py-10 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">
              Нажмите кнопку выше, чтобы открыть 10 слов на сегодня.
            </p>
          </div>
        )}

        {/* ===== МЕСТО ДЛЯ РЕКЛАМЫ РСЯ ===== */}
        <section className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center min-h-[120px]">
          <span className="text-xs text-gray-400 mb-2">Реклама</span>
          <div className="text-gray-400 text-sm italic">
            Здесь будет ваш рекламный блок
          </div>
        </section>

        <footer className="mt-6 text-center text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-6">
          <p>© 2024 Daily English. Все права защищены.</p>
        </footer>
      </div>
    </Page>
  );
}