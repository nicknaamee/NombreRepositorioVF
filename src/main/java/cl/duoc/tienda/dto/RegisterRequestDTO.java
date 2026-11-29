package cl.duoc.tienda.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTO para el registro publico de nuevos clientes en POST /v1/auth/register.
 * El rol no se recibe desde el cliente porque el registro publico siempre crea CLIENTE.
 */
public class RegisterRequestDTO {

    @NotBlank(message = "El nombre es obligatorio.")
    @Size(max = 50, message = "El nombre no puede superar los 50 caracteres.")
    private String nombre;

    @Size(max = 100, message = "Los apellidos no pueden superar los 100 caracteres.")
    private String apellidos = "";

    @Size(max = 12, message = "El RUN no puede superar los 12 caracteres.")
    private String run;

    @NotBlank(message = "El correo es obligatorio.")
    @Email(message = "Ingresa un correo electronico valido.")
    @Size(max = 100, message = "El correo no puede superar los 100 caracteres.")
    private String email;

    @NotBlank(message = "La contrasena es obligatoria.")
    @Size(min = 4, max = 60, message = "La contrasena debe tener entre 4 y 60 caracteres.")
    @JsonAlias("clave")
    private String password;

    private String fecha = "";
    private String region = "";
    private String comuna = "";

    @Size(max = 300, message = "La direccion no puede superar los 300 caracteres.")
    private String direccion = "";

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public String getRun() {
        return run;
    }

    public void setRun(String run) {
        this.run = run;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getFecha() {
        return fecha;
    }

    public void setFecha(String fecha) {
        this.fecha = fecha;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getComuna() {
        return comuna;
    }

    public void setComuna(String comuna) {
        this.comuna = comuna;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }
}
