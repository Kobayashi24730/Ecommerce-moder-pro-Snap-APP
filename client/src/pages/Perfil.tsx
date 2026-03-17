import { useState } from "react";
import "../styles/ProfileStyles.css";

interface UserProfile {
  firstName: string;
  lastName: string;
  occupation: string;
  fatherName: string;
  motherName: string;
  gender: string;
  religion: string;
  admissionDate: string;
  className: string;
  roll: string;
  id: string;
  address: string;
  location: string;
  email: string;
  phone: string;
}

export default function Profile() {

  const [user, setUser] = useState<UserProfile>({
    firstName: "Jordan",
    lastName: "Hamidul",
    occupation: "Web Developer",
    fatherName: "Hamidul",
    motherName: "Fatima",
    gender: "Male",
    religion: "Islam",
    admissionDate: "2022-09-01",
    className: "Inter",
    roll: "57",
    id: "134587",
    address: "Household de Jamshed",
    location: "Jamshed Para 3456",
    email: "jordan@email.com",
    phone: "+880 34567890"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.currentTarget;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSaving(false);
    setIsEditing(false);
    setSuccessMessage("Perfil atualizado com sucesso!");
    
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to initial state if needed
  };

  return (
    <div className="profile-container">

      {/* HEADER */}

      <div className="profile-header">

        <div className="profile-info">
          
          <div className="profile-avatar-wrapper">
            <img
              src={`https://i.pravatar.cc/150?u=${user.email}`}
              alt="avatar"
              className="profile-avatar"
            />
            {isEditing && <div className="avatar-overlay">Editar</div>}
          </div>

          <div className="profile-details">
            <h1 className="profile-name">{user.firstName} {user.lastName}</h1>
            <p className="profile-occupation">{user.occupation}</p>

            <div className="profile-contact">
              <span className="contact-item">
                <i className="icon">📞</i>
                {user.phone}
              </span>
              <span className="contact-item">
                <i className="icon">✉️</i>
                {user.email}
              </span>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          {!isEditing ? (
            <button 
              className="btn btn-primary"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Editar Perfil
            </button>
          ) : (
            <div className="action-group">
              <button 
                className="btn btn-success"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? "Salvando..." : "✓ Salvar"}
              </button>
              <button 
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                ✕ Cancelar
              </button>
            </div>
          )}
        </div>

      </div>

      {/* SUCCESS MESSAGE */}

      {successMessage && (
        <div className="success-message">
          <span>✓</span>
          {successMessage}
        </div>
      )}

      {/* FORM */}

      <div className="profile-form">

        <div className="form-section">
          <h3 className="form-section-title">Informações Pessoais</h3>
          
          <div className="form-grid">

            <div className="form-group">
              <label>Primeiro Nome</label>
              <input
                type="text"
                name="firstName"
                value={user.firstName}
                onChange={handleChange}
                placeholder="Primeiro Nome"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Sobrenome</label>
              <input
                type="text"
                name="lastName"
                value={user.lastName}
                onChange={handleChange}
                placeholder="Sobrenome"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Profissão</label>
              <input
                type="text"
                name="occupation"
                value={user.occupation}
                onChange={handleChange}
                placeholder="Profissão"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Nome do Pai</label>
              <input
                type="text"
                name="fatherName"
                value={user.fatherName}
                onChange={handleChange}
                placeholder="Nome do Pai"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Nome da Mãe</label>
              <input
                type="text"
                name="motherName"
                value={user.motherName}
                onChange={handleChange}
                placeholder="Nome da Mãe"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Gênero</label>
              <select
                name="gender"
                value={user.gender}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="Male">Masculino</option>
                <option value="Female">Feminino</option>
                <option value="Other">Outro</option>
              </select>
            </div>

            <div className="form-group">
              <label>Religião</label>
              <input
                type="text"
                name="religion"
                value={user.religion}
                onChange={handleChange}
                placeholder="Religião"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Data de Admissão</label>
              <input
                type="date"
                name="admissionDate"
                value={user.admissionDate}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

          </div>
        </div>

        <div className="form-section">
          <h3 className="form-section-title">Informações Acadêmicas</h3>
          
          <div className="form-grid">

            <div className="form-group">
              <label>Classe</label>
              <input
                type="text"
                name="className"
                value={user.className}
                onChange={handleChange}
                placeholder="Classe"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Número de Chamada</label>
              <input
                type="text"
                name="roll"
                value={user.roll}
                onChange={handleChange}
                placeholder="Número de Chamada"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>ID</label>
              <input
                type="text"
                name="id"
                value={user.id}
                onChange={handleChange}
                placeholder="ID"
                disabled={!isEditing}
              />
            </div>

          </div>
        </div>

        <div className="form-section">
          <h3 className="form-section-title">Endereço</h3>
          
          <div className="form-grid">

            <div className="form-group full-width">
              <label>Endereço</label>
              <input
                type="text"
                name="address"
                value={user.address}
                onChange={handleChange}
                placeholder="Endereço Completo"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group full-width">
              <label>Localização</label>
              <input
                type="text"
                name="location"
                value={user.location}
                onChange={handleChange}
                placeholder="Localização"
                disabled={!isEditing}
              />
            </div>

          </div>
        </div>

        <div className="form-section">
          <h3 className="form-section-title">Contato</h3>
          
          <div className="form-grid">

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                placeholder="Email"
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label>Telefone</label>
              <input
                type="tel"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                placeholder="Telefone"
                disabled={!isEditing}
              />
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
