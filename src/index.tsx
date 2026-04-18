import { createRoot } from 'react-dom/client';
import { StrictMode, useState, type CSSProperties } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	type ArticleStateType,
} from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

type RootStyles = CSSProperties & {
	'--font-family'?: string;
	'--font-size'?: string;
	'--font-color'?: string;
	'--container-width'?: string;
	'--bg-color'?: string;
};

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [appliedSettings, setAppliedSettings] =
		useState<ArticleStateType>(defaultArticleState);

	const handleApply = (settings: ArticleStateType) => {
		setAppliedSettings(settings);
	};

	const handleReset = () => {
		setAppliedSettings(defaultArticleState);
	};

	const rootStyles: RootStyles = {
		'--font-family': appliedSettings.fontFamilyOption.value,
		'--font-size': appliedSettings.fontSizeOption.value,
		'--font-color': appliedSettings.fontColor.value,
		'--container-width': appliedSettings.contentWidth.value,
		'--bg-color': appliedSettings.backgroundColor.value,
	};

	return (
		<main className={clsx(styles.main)} style={rootStyles}>
			<ArticleParamsForm
				appliedSettings={appliedSettings}
				onApply={handleApply}
				onReset={handleReset}
			/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
