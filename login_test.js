Feature('login');

Scenario('Login com sucesso', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/')
    I.click('Login')
    I.wait(1)
    I.waitForText('Login',10)
    I.fillField('#user', 'dsndias123@gmail.com')
    I.fillField('#password','123456')
    I.wait(1)
    I.click('#btnLogin');
    I.waitForText('Login realizado',3);
    I.wait(1)

}) .tag('@sucesso')

Scenario('Tentando Logar digitando apenas o e-mail', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/')
    I.click('Login')
    I.waitForText('Login',10)
    I.fillField('#user', 'dsndias123@gmail.com')
    I.click('#btnLogin')
    I.waitForText('Senha inválida',3) 

}) .tag('@semSenha')

Scenario('Tentando logar sem digitar e-mail e senha', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/')
    I.click('Login')
    I.waitForText('Login',10)
    I.click('#btnLogin')
    I.waitForText('E-mail inválido',3)

    }) .tag('@semEmaileSenha')

Scenario('Tentando Logar digitando apenas a senha', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/')
    I.click('Login')
    I.waitForText('Login',10)
    I.fillField('#password', '123456')
    I.click('#btnLogin')
    I.waitForText('E-mail inválido',3)

}) .tag('@semEmail')

