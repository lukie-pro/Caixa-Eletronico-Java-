import java.util.ArrayList;
import java.util.Scanner;

// Classe da conta corrente
class ContaCorrente {
    private double saldo;
    private ArrayList<String> extrato; // Lista para guardar as operações

    public ContaCorrente(double saldoInicial) {
        this.saldo = saldoInicial;
        this.extrato = new ArrayList<>();
        extrato.add("Conta criada com saldo inicial de R$ " + saldoInicial);
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double valor) {
        if (valor > 0) {
            saldo += valor;
            String registro = "Depósito de R$ " + valor + " realizado.";
            extrato.add(registro);
            System.out.println(registro);
        } else {
            System.out.println("Valor inválido! O depósito deve ser maior que zero.");
        }
    }

    public void sacar(double valor) {
        if (valor > 0 && valor <= saldo) {
            saldo -= valor;
            String registro = "Saque de R$ " + valor + " realizado.";
            extrato.add(registro);
            System.out.println(registro);
        } else {
            System.out.println("Operação não realizada! Saldo insuficiente ou valor inválido.");
        }
    }

    public void verExtrato() {
        System.out.println("\n=== EXTRATO DA CONTA ===");
        for (String movimento : extrato) {
            System.out.println(movimento);
        }
        System.out.println("Saldo atual: R$ " + saldo);
    }
}

// Classe principal do caixa eletrônico
public class CaixaEletronico {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Criar conta com saldo inicial
        ContaCorrente minhaConta = new ContaCorrente(550);

        int opcao;
        do {
            System.out.println("\n=== CAIXA ELETRÔNICO ===");
            System.out.println("1 - Consultar saldo");
            System.out.println("2 - Depositar");
            System.out.println("3 - Sacar");
            System.out.println("4 - Ver extrato");
            System.out.println("5 - Sair");
            System.out.print("Escolha uma opção: ");
            opcao = scanner.nextInt();

            switch (opcao) {
                case 1:
                    System.out.println("Seu saldo atual é: R$ " + minhaConta.getSaldo());
                    break;
                case 2:
                    System.out.print("Digite o valor do depósito: R$ ");
                    double valorDeposito = scanner.nextDouble();
                    minhaConta.depositar(valorDeposito);
                    break;
                case 3:
                    System.out.print("Digite o valor do saque: R$ ");
                    double valorSaque = scanner.nextDouble();
                    minhaConta.sacar(valorSaque);
                    break;
                case 4:
                    minhaConta.verExtrato();
                    break;
                case 5:
                    System.out.println("Saindo... Obrigado por utilizar nosso caixa eletrônico!");
                    break;
                default:
                    System.out.println("Opção inválida! Tente novamente.");
            }
        } while (opcao != 5);

        scanner.close();
    }
}