from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "OpenBooking API"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "postgresql+psycopg://openbooking:openbooking@db:5432/openbooking"
    rpc_url: str = "http://hardhat:8545"
    escrow_contract_address: str = ""
    ipfs_gateway_base: str = "https://ipfs.io/ipfs"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
