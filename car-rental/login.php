<?php
include "db.php";

//track login system user
session_start();

if(isset($_POST['login']))
{
    $email = trim($_POST['email']);
    $password = $_POST['password'];

    // Check empty fields
    if(empty($email) || empty($password)) 
    {
        echo "All fields are required!";
        exit();
    }

    // Validate email format
    if(!filter_var($email, FILTER_VALIDATE_EMAIL)) 
    {
        echo "Invalid email format!";
        exit();
    }

    // Prepare statement
    $stmt = $conn->prepare("\n        SELECT id, name, email, password\n        FROM users\n        WHERE email = ?\n    ");
    if(!$stmt) {
        error_log("Prepare failed: " . $conn->error);
        echo "Database error.";
        exit();
    }
    $stmt->bind_param("s", $email);// bind the email parameter
    if(!$stmt->execute()){
        error_log("Execute failed: " . $stmt->error);
        echo "Database error.";
        $stmt->close();
        $conn->close();
        exit();
    }
    $stmt->store_result();

    

    if($stmt->num_rows == 1)
    {
        $stmt -> bind_result($user_id, $user_name, $user_email, $hashPassword);
        $stmt -> fetch();

        // Verify password
        if(!empty($hashPassword) && password_verify($password, $hashPassword))
        {
            // Regenerate session ID to prevent session fixation
            session_regenerate_id(true);

            $_SESSION['user_id'] = $user_id;
            $_SESSION['user_name'] = $user_name;
            $_SESSION['user_email'] = $user_email;

            //
            $_SESSION['logged_in'] = true;

            // Redirect after successful login
            header("Location: index.php");
            exit();
        }
        else
        {
            // Do not reveal whether email or password was incorrect
            echo "Invalid email or password.";
        }
    }
    else
    {
        // Do not reveal whether email or password was incorrect
        echo "Invalid email or password.";
    }

    $stmt->close();
    $conn->close();
}