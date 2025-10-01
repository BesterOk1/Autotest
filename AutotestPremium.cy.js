describe('Проверка покупки нового аватара', function () {                 // название набора тестов
    it('e2e тест на покупку нового аватара для тренера', function () {   // название теста
         cy.visit('https://pokemonbattle.ru/');                          // переходим на сайт https://pokemonbattle.ru/
         cy.get('input[id="k_email"]').type('USER_LOGIN');                   // вводим логин
         cy.get('input[id="k_password"]').type('USER_PASSWORD');               // вводим пароль
         cy.get('button[type="submit"]').click();                // нажимаем кнопку Подтвердить
         cy.wait(2000);
         cy.get('.header_card_trainer').click();            // Клик в шапке на аву тренера
         cy.wait(2000);
         cy.get('.k_mobile > :nth-child(5) > #dropdown > img').click(); // нажимаем кнопку Смена аватара
         cy.get('.available > button').first().click();   // кликаем Купить у первого доступного аватара
         cy.get('.card_number').type('4620869113632996');                     // вводим номер карты
         cy.get('.card_csv').type('125');                             // вводим CVV карты
         cy.get('.card_date').type('1226');                           // вводим срок действия карты
         cy.get('.card_name').type('NAME');                           // вводим имя владельца действия карты
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();     // нажимаем кнопку Оплатить
         cy.get('.threeds_number').type('56456');                            // вводим код подтверждения СМС
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // нажимаем кнопку Оплатить
         cy.contains('Покупка прошла успешно').should('be.visible');     // проверяем наличие и видимость сообщения об успешной покупке
     });
 });
 
 
 describe('Проверка покупки и отмены подписки "Покемон Premium"', function () {                 // название набора тестов
    it('e2e тест на покупку и отмены Premium для тренера', function () {   // название теста
         cy.visit('https://pokemonbattle.ru/');                          // переходим на сайт https://pokemonbattle.ru/
         cy.wait(2000);
         cy.get('input[id="k_email"]').type('USER_LOGIN');                   // вводим логин
         cy.get('input[id="k_password"]').type('USER_PASSWORD');               // вводим пароль
         cy.get('button[type="submit"]').click();                // нажимаем кнопку Подтвердить
         cy.wait(2000);
         cy.get('.header_card_trainer').click();            // Клик в шапке на аву тренера
         cy.wait(2000);
         cy.get('[data-qa="premium"]').click(); // нажимаем кнопку Pokemon Premium
         cy.wait(2000);
         cy.get('.auth__input').type('100');   // вводим количество дней "100"
         cy.get('#buy-premium').click();  // нажимаем кнопку "Перейти к оплате"
         cy.wait(2000);
         cy.get('.card_number').type('4620869113632996');                     // вводим номер карты
         cy.get('.card_csv').type('125');                             // вводим CVV карты
         cy.get('.card_date').type('1226');                           // вводим срок действия карты
         cy.get('.card_name').type('NAME');                           // вводим имя владельца действия карты
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();     // нажимаем кнопку Оплатить
         cy.wait(2000);
         cy.get('.threeds_number').type('56456');                            // вводим код подтверждения СМС
         cy.wait(2000);
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // нажимаем кнопку Оплатить
         cy.wait(2000);
         cy.contains('Покупка прошла успешно').should('be.visible');     // проверяем наличие и видимость сообщения об успешной покупке
         cy.get('.style_1_base_link_blue').click();   // нажимаем на кнопку Вернуться в магазин
         cy.wait(2000);
         cy.contains('Премиум успешно подключен!').should('be.visible')  // проверяем наличие и видимость сообщения об успешной покупке на странице покемонов
         cy.get('#ok-battles-premium').click(); // нажимаем на кнопку К битвам
         cy.wait(2000);
         cy.get('.header_card_trainer').click();            // Клик в шапке на аву тренера
         cy.wait(2000);
         cy.get('[data-qa="premium"]').click(); // нажимаем кнопку Pokemon Premium
         cy.wait(2000);
         cy.get('#cancel-premium').click()  // нажимаем на кнопку Отменить подписку
         cy.wait(2000);
         cy.get('#cancel-go-premium').click() // нажимаем на кнопку подтверждения отмены подписки
         cy.wait(2000);
         cy.contains('Вы отменили подписку :(').should('be.visible') // проверяем наличие и видимость сообщения об успешной отмене подписки
        
        
        });
 });