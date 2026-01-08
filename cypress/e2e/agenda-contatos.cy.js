/// <reference types="cypress" />

describe('Agenda de Contatos - EBAC', () => {
  beforeEach(() => {
    cy.visit('/')
    // Wait for the app to fully render
    cy.get('input').should('be.visible')
  })

  // Funcao auxiliar para adicionar contato - using robust selectors
  const adicionarContato = (nome, telefone, email) => {
    cy.get('input[placeholder*="Nome"], input[placeholder*="nome"]').first().clear().type(nome)
    cy.get('input[placeholder*="Telefone"], input[placeholder*="telefone"]').first().clear().type(telefone)
    cy.get('input[placeholder*="mail"]').first().clear().type(email)
    cy.contains('button', 'Adicionar').click()
  }

  describe('Inclusao de Contato', () => {
    it('deve adicionar um novo contato com sucesso', () => {
      const contato = {
        nome: 'Joao Silva',
        telefone: '11999998888',
        email: 'joao.silva@email.com'
      }

      adicionarContato(contato.nome, contato.telefone, contato.email)

      // Verificar se o contato foi adicionado
      cy.contains(contato.nome).should('exist')
    })

    it('deve adicionar multiplos contatos', () => {
      adicionarContato('Maria Santos', '11988887777', 'maria@email.com')
      cy.contains('Maria Santos').should('exist')

      adicionarContato('Pedro Costa', '11977776666', 'pedro@email.com')
      cy.contains('Pedro Costa').should('exist')
    })
  })

  describe('Alteracao de Contato', () => {
    it('deve editar o nome de um contato existente', () => {
      // Clicar no primeiro botão de editar
      cy.get('button.edit').first().click()

      // Preencher novo nome
      cy.get('input[placeholder="Nome"]').clear().type('Nome Editado Teste')

      // Clicar no botão submit do form (muda de Adicionar para Salvar em modo edição)
      cy.get('form button[type="submit"]').click()

      // Verificar alteração
      cy.contains('Nome Editado Teste').should('exist')
    })

    it('deve editar o telefone de um contato existente', () => {
      // Clicar no primeiro botão de editar
      cy.get('button.edit').first().click()

      // Editar telefone
      cy.get('input[placeholder="Telefone"]').clear().type('99999999999')

      // Clicar no botão submit
      cy.get('form button[type="submit"]').click()

      // Verificar alteração
      cy.contains('99999999999').should('exist')
    })
  })

  describe('Remocao de Contato', () => {
    it('deve remover um contato da lista', () => {
      // Contar botões de deletar antes
      cy.get('button.delete, button.remove').then($buttons => {
        const quantidadeAntes = $buttons.length

        // Clicar no primeiro
        cy.wrap($buttons.first()).click()

        // Verificar que diminuiu
        cy.get('button.delete, button.remove').should('have.length', quantidadeAntes - 1)
      })
    })
  })
})
