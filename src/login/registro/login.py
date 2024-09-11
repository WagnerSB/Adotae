def verifyPassword(password, email):
    # Acessar o banco para verificar a senha:
    # DBPassword = senhaBanco()
    if(password == DBPassword):
        return True