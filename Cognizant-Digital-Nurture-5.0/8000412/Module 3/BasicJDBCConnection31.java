import java.sql.*;

public class BasicJDBCConnection31 {
    public static void main(String[] args) {

        String url = "jdbc:sqlite:student.db";

        try {
            Connection con = DriverManager.getConnection(url);

            Statement stmt = con.createStatement();

            stmt.executeUpdate("""
                CREATE TABLE IF NOT EXISTS students (
                    id INTEGER PRIMARY KEY,
                    name TEXT,
                    age INTEGER
                )
            """);

            stmt.executeUpdate("""
                INSERT OR IGNORE INTO students
                VALUES (1, 'Ravi', 20)
            """);

            ResultSet rs =
                stmt.executeQuery("SELECT * FROM students");

            while (rs.next()) {
                System.out.println(
                    rs.getInt("id") + " " +
                    rs.getString("name") + " " +
                    rs.getInt("age")
                );
            }

            con.close();

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}