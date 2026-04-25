import { useEffect } from "react";
import clsx from "clsx";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import { TextField, Button, DatePicker, Select } from "@/components";
import { schema } from "./invoice-form.schema";
import {
  InvoiceFormItem,
  dateToString,
  stringToDate,
  paymentOptions,
  useSaveInvoice,
  useUpdateInvoice,
  IInvoice,
} from "@/features/invoices";
import { composeForm } from "./invoice-form.utils";
import {
  type InvoiceFormProps,
  type InvoiceFormSchema,
} from "./invoice-form.types";
import styles from "./invoice-form.module.scss";

export const InvoiceForm = (props: InvoiceFormProps) => {
  const { defaultValues, onSave, onCancel } = props;
  const { mutate: saveInvoice, isLoading: isSavingInvoice } = useSaveInvoice();
  const { mutate: updateInvoice, isLoading: isUpdatingInvoice } =
    useUpdateInvoice();

  const {
    control,
    formState: { errors },
    register,
    handleSubmit,
    reset,
    getValues,
  } = useForm<InvoiceFormSchema>({
    defaultValues: defaultValues ?? { items: [] },
    resolver: zodResolver(schema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const isEditMode = !!defaultValues;

  const successCallback = {
    onSuccess: async () => {
      reset();
      onSave?.();
    },
  };

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const handleCancelOrDiscardClick = () => {
    reset();

    if (isEditMode) return onCancel?.();
  };

  const performMutation = (form: IInvoice) => {
    if (isEditMode) {
      updateInvoice(form, successCallback);
    } else {
      saveInvoice(form, successCallback);
    }
  };

  const handleSaveDraftClick = async () => {
    const form = getValues();
    const composedForm = composeForm(form, "draft");

    performMutation(composedForm as IInvoice);
  };

  const submit = handleSubmit((data) => {
    const composedForm = composeForm(data, "pending");

    performMutation(composedForm as IInvoice);
  });

  return (
    <>
      <article className={styles.wrapper}>
        <h1 className={styles.main_title}>
          {isEditMode ? "编辑 " : "新建发票"}
          {isEditMode && <span>{defaultValues.id}</span>}
        </h1>

        <form id="main-form" className={styles.form} onSubmit={submit}>
          <section className={styles.bill_from_section}>
            <h2 className={styles.section_title}>发票来自</h2>

            <TextField
              label="街道地址"
              errorMessage={errors.senderAddress?.street?.message}
              {...register("senderAddress.street")}
            />

            <TextField
              label="城市"
              errorMessage={errors.senderAddress?.city?.message}
              {...register("senderAddress.city")}
            />

            <TextField
              label="邮编"
              errorMessage={errors.senderAddress?.postCode?.message}
              {...register("senderAddress.postCode")}
            />

            <TextField
              label="国家"
              errorMessage={errors.senderAddress?.country?.message}
              {...register("senderAddress.country")}
            />
          </section>

          <section className={styles.bill_to_section}>
            <h2 className={styles.section_title}>账单寄往</h2>

            <TextField
              label="客户名称"
              errorMessage={errors.clientName?.message}
              {...register("clientName")}
            />

            <TextField
              label="客户邮箱"
              errorMessage={errors.clientEmail?.message}
              {...register("clientEmail")}
            />

            <TextField
              label="街道地址"
              errorMessage={errors.clientAddress?.street?.message}
              {...register("clientAddress.street")}
            />

            <TextField
              label="城市"
              errorMessage={errors.clientAddress?.city?.message}
              {...register("clientAddress.city")}
            />

            <TextField
              label="邮编"
              errorMessage={errors.clientAddress?.postCode?.message}
              {...register("clientAddress.postCode")}
            />

            <TextField
              label="国家"
              errorMessage={errors.clientAddress?.country?.message}
              {...register("clientAddress.country")}
            />
          </section>

          <section className={styles.date_section}>
            <Controller
              control={control}
              name="createdAt"
              render={({ field: { value, onChange } }) => (
                <DatePicker
                  label="发票日期"
                  name="createdAt"
                  errorMessage={errors.createdAt?.message}
                  selected={value ? stringToDate(value) : null}
                  onChange={(date) => onChange(dateToString(date as Date))}
                  disabled={isEditMode && defaultValues.status !== "draft"}
                />
              )}
            />

            <Controller
              control={control}
              name="paymentTerms"
              render={({ field: { value, onChange } }) => (
                <Select
                  label="付款条款"
                  name="paymentTerms"
                  aria-label="付款条款"
                  errorMessage={errors.paymentTerms?.message}
                  options={paymentOptions}
                  value={paymentOptions.find((o) => o.value === value) || null}
                  onChange={(opt) => onChange(opt?.value)}
                />
              )}
            />

            <TextField
              label="项目描述"
              errorMessage={errors.description?.message}
              {...register("description")}
            />
          </section>

          <section className={styles.item_list_section}>
            <h2>商品列表</h2>

            {!!fields.length && (
              <div className={styles.form_list}>
                {fields.map((field, index) => (
                  <InvoiceFormItem
                    key={field.id}
                    index={index}
                    control={control}
                    errors={errors}
                    register={register}
                    remove={remove}
                  />
                ))}
              </div>
            )}

            <Button
              variant="secondary"
              type="button"
              onClick={() =>
                append({ id: uuidv4(), name: "", price: 0, quantity: 1 })
              }
            >
              + 添加新商品
            </Button>
          </section>
        </form>
      </article>
      <div
        className={clsx(
          styles.form_actions,
          {
            [styles.form_actions_new]:
              !isEditMode || defaultValues.status === "draft",
          },
          {
            [styles.form_actions_edit]:
              isEditMode && defaultValues.status !== "draft",
          }
        )}
      >
        <Button
          variant="secondary"
          type="button"
          onClick={handleCancelOrDiscardClick}
        >
          {isEditMode && defaultValues.status !== "draft"
            ? "取消"
            : "放弃"}
        </Button>
        {(!isEditMode || defaultValues.status === "draft") && (
          <Button
            type="button"
            variant="tertiary"
            loading={isSavingInvoice || isUpdatingInvoice}
            disabled={isSavingInvoice || isUpdatingInvoice}
            onClick={handleSaveDraftClick}
          >
            保存为草稿
          </Button>
        )}
        <Button
          form="main-form"
          loading={isSavingInvoice || isUpdatingInvoice}
          disabled={isSavingInvoice || isUpdatingInvoice}
        >
          {isEditMode && defaultValues.status !== "draft"
            ? "保存更改"
            : "保存并发送"}
        </Button>
      </div>
    </>
  );
};
