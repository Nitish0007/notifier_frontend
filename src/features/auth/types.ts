export type AuthSession = {
  auth_token: string;
  account: AuthAccount;
};

export type LoginPayloadData = {
  email: string;
  password: string;
};

export type LoginPayload = {
  login: LoginPayloadData;
};

export type SignupPayloadData = {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirm_password: string;
};

export type SignupPayload = {
  account: SignupPayloadData;
};

export type AuthAccount = {
  email: string;
  account_id: string;
  first_name: string;
  last_name: string;
}

export type AuthResponse = {
  data: {
    auth_token: string;
    account: AuthAccount;
  };
  message: string;
};
