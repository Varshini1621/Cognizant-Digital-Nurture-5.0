import java.sql.*;

class StudentDAO {

    private Connection con;

    public StudentDAO() throws SQLException {
        con = DriverManager.getConnection("jdbc:sqlite:student.db");
    }

    public void createTable() throws SQLException {
        String sql = """
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY,
                name TEXT,
                age INTEGER
            )
        """;

        Statement stmt = con.createStatement();
        stmt.execute(sql);
    }

    public void insertStudent(int id, String name, int age)
            throws SQLException {

        String sql =
                "INSERT INTO students(id, name, age) VALUES (?, ?, ?)";

        PreparedStatement ps = con.prepareStatement(sql);

        ps.setInt(1, id);
        ps.setString(2, name);
        ps.setInt(3, age);

        ps.executeUpdate();

        System.out.println("Student inserted successfully.");
    }

    public void updateStudent(int id, String newName)
            throws SQLException {

        String sql =
                "UPDATE students SET name=? WHERE id=?";

        PreparedStatement ps = con.prepareStatement(sql);

        ps.setString(1, newName);
        ps.setInt(2, id);

        int rows = ps.executeUpdate();

        if (rows > 0) {
            System.out.println("Student updated successfully.");
        } else {
            System.out.println("Student ID not found.");
        }
    }
}

public class InsertAndUpdateJDBC32 {

    public static void main(String[] args) {

        try {

            StudentDAO dao = new StudentDAO();

            dao.createTable();

            dao.insertStudent(2, "Varshini", 20);

            dao.updateStudent(2, "Varshini S");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
