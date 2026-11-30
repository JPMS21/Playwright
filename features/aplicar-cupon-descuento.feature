Feature: Aplicar cupón de descuento en el carrito

  Background:
    Given el usuario ha iniciado sesión
    And tiene productos en el carrito por un total de 100.00

  Scenario: Aplicar un cupón válido
    When aplica el cupón "DESC10"
    Then el total del carrito debe ser 90.00

  Scenario Outline: Cupones que no se pueden aplicar
    When aplica el cupón "<cupon>"
    Then debe ver el mensaje "<mensaje>"
    And el total del carrito debe seguir en 100.00

    Examples:
      | cupon     | mensaje         |
      | VENCIDO20 | Cupón expirado  |
      | NOEXISTE  | Cupón inválido  |
