import React from 'react';
import { Character } from './character.vm';
import * as classes from './character.styles';
import { TextFieldComponent } from '#common/components';
import { EpisodeCollectionContainer } from '#pods/episode-collection/episode-collection.container';
import { Form, Formik, Field } from 'formik';
import { saveCharacter } from './api';
import Button from '@mui/material/Button';


interface Props {
  character: Character;
}

export interface CharacterBestSentence {
  bestSentence: string;
}

export const CharacterComponent: React.FunctionComponent<Props> = (props) => {
  const { character} = props;

  const onSave = (values: CharacterBestSentence) => {
    const updatedCharacter = { ...character, bestSentence: values.bestSentence };
    saveCharacter(updatedCharacter)
      .then((ok) => {
        console.log('Save result:', ok);
      })
      .catch((err) => {
        console.error('Save failed:', err);
      });
  }

  return (
    <div className={classes.root}>
      <div className={classes.characterData}>
        <section>
          <img src={character.image} alt={character.name} className={classes.image} />
        </section>
        <section>
          <h1>{character.name}</h1>
          <p className={classes.dataField}>
            <span className={classes.field}>Species:</span>
            {character.species}
            </p>
          <p className={classes.dataField}>
            <span className={classes.field}>Status:</span>
            {character.status}
          </p>
          <p className={classes.dataField}>
            <span className={classes.field}>Location:</span>
            {character.location.name}
          </p>
          <Formik<CharacterBestSentence>
            initialValues={{ bestSentence: character.bestSentence }}
            enableReinitialize
            onSubmit={onSave}
          >
            <Form>
              <Field name="bestSentence">
                {({ field }: any) => (
                  <TextFieldComponent
                    {...field}
                    className={classes.dataField}
                    placeholder={character.bestSentence ? character.bestSentence : 'Add your best sentence for this character!'}
                    label="Best sentence"
                  />
                )}
              </Field>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                style={{ marginTop: '16px' }}
              >
                Save Best Sentence
              </Button>
            </Form>
          </Formik>
        </section>
      </div>


      <p className={classes.dataField}>
        <span className={classes.field}>Character episodes:</span>
      </p>
      <EpisodeCollectionContainer episodeCollection={character.episode} />
    </div>
  );
};

