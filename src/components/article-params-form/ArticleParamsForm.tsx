import { useState, useRef, useEffect, type FormEvent } from 'react';
import { clsx } from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Text } from 'src/ui/text';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

import {
	defaultArticleState,
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	type ArticleStateType,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	appliedSettings: ArticleStateType;
	onApply: (settings: ArticleStateType) => void;
	onReset: () => void;
};

export const ArticleParamsForm = ({
	appliedSettings,
	onApply,
	onReset,
}: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const [formSettings, setFormSettings] =
		useState<ArticleStateType>(defaultArticleState);
	const sidebarRef = useRef<HTMLElement>(null);

	useOutsideClickClose({
		isOpen,
		onChange: setIsOpen,
		rootRef: sidebarRef as React.RefObject<HTMLDivElement>,
	});

	useEffect(() => {
		if (isOpen) {
			setFormSettings(appliedSettings);
		}
	}, [isOpen, appliedSettings]);

	const handleToggle = () => setIsOpen((prev) => !prev);

	const handleSettingChange = (
		field: keyof ArticleStateType,
		value: ArticleStateType[keyof ArticleStateType]
	) => {
		setFormSettings((prev) => ({ ...prev, [field]: value }));
	};

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onApply(formSettings);
	};

	const handleReset = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setFormSettings(defaultArticleState);
		onReset();
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={handleToggle} />

			<aside
				className={clsx(styles.container, { [styles.container_open]: isOpen })}
				ref={sidebarRef}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text size={25} weight={800} uppercase>
						Настройки статьи
					</Text>

					{/* 1. Шрифт */}
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={formSettings.fontFamilyOption}
						onChange={(option) =>
							handleSettingChange('fontFamilyOption', option)
						}
					/>

					{/* 2. Размер шрифта*/}
					<RadioGroup
						name='font-size'
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={formSettings.fontSizeOption}
						onChange={(option) => handleSettingChange('fontSizeOption', option)}
					/>

					{/* 3. Цвет текста*/}
					<Select
						title='Цвет текста'
						options={fontColors}
						selected={formSettings.fontColor}
						onChange={(option) => handleSettingChange('fontColor', option)}
					/>

					{/* 4. Цвет фона*/}
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={formSettings.backgroundColor}
						onChange={(option) =>
							handleSettingChange('backgroundColor', option)
						}
					/>

					{/* 5. Ширина контента*/}
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={formSettings.contentWidth}
						onChange={(option) => handleSettingChange('contentWidth', option)}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
