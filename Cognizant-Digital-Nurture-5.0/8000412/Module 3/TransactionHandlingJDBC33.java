import java.sql.*;

public class TransactionHandlingJDBC33 {

    public static void transfer(
            Connection con,
            int fromAcc,
            int toAcc,
            double amount)
            throws SQLException {

        try {

            con.setAutoCommit(false);

            PreparedStatement debit =
                    con.prepareStatement(
                            "UPDATE accounts SET balance = balance - ? WHERE id = ?");

            debit.setDouble(1, amount);
            debit.setInt(2, fromAcc);

            debit.executeUpdate();

            PreparedStatement credit =
                    con.prepareStatement(
                            "UPDATE accounts SET balance = balance + ? WHERE id = ?");

            credit.setDouble(1, amount);
            credit.setInt(2, toAcc);

            credit.executeUpdate();

            con.commit();

            System.out.println("Transfer Successful");

        } catch (Exception e) {

            con.rollback();

            System.out.println("Transfer Failed");
        }
    }

    public static void main(String[] args) {

        try {

            Connection con =
                    DriverManager.getConnection("jdbc:sqlite:student.db");

            Statement stmt = con.createStatement();

            stmt.execute("""
                CREATE TABLE IF NOT EXISTS accounts (
                    id INTEGER PRIMARY KEY,
                    balance REAL
                )
            """);

            stmt.execute("""
                INSERT OR IGNORE INTO accounts
                VALUES (1, 5000)
            """);

            stmt.execute("""
                INSERT OR IGNORE INTO accounts
                VALUES (2, 3000)
            """);

            transfer(con, 1, 2, 1000);

            ResultSet rs =
                    stmt.executeQuery("SELECT * FROM accounts");

            System.out.println("\nAccount Details:");

            while (rs.next()) {

                System.out.println(
                        "ID: " +
                        rs.getInt("id") +
                        " Balance: " +
                        rs.getDouble("balance"));
            }

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}