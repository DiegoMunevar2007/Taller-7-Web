import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Account } from "./account.entity";

@Entity()
export class Loan {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "decimal" })
    amount: number;

    @Column({ type: "decimal" })
    rate: number;

    @Column()
    termMonths: number;

    @Column({ type: "decimal" })
    monthlyPayment: number;

    @ManyToOne(() => Account, (account) => account.loans)
    account: Account;

    @CreateDateColumn()
    createdAt: Date;
}